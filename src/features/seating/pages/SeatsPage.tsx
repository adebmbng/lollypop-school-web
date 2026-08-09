import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import { Skeleton } from '@/components/primitives/Skeleton';
import { useInvitation } from '@/features/invitation/useInvitation';
import { InvitationRecovery } from '@/features/invitation/components/InvitationRecovery';
import { fixtureSeatRepository } from '../repository';
import { recommendAdjacentSeats, sortSeats } from '../seatingLogic';
import type { Seat, SeatHold } from '../schema';
import { useSeats } from '../useSeats';
import styles from './SeatsPage.module.css';

export default function SeatsPage() {
  const { invitationToken = '' } = useParams();
  const navigate = useNavigate();
  const invitationState = useInvitation(invitationToken);
  const { layout, seats, loading, error } = useSeats();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [hold, setHold] = useState<SeatHold | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [conflicts, setConflicts] = useState<string[]>([]);
  const [needAccessible, setNeedAccessible] = useState(false);

  const invitation = invitationState.status === 'loaded' ? invitationState.invitation : null;

  // Poll the seat inventory (realtime-ish visual refresh through the boundary).
  useEffect(() => {
    const timer = setInterval(async () => {
      const fresh = await fixtureSeatRepository.getSeats();
      // Re-apply local selection against the fresh inventory.
      setSeatsHeld(fresh);
    }, 5000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function setSeatsHeld(fresh: Seat[]) {
    setConflicts((prev) => {
      const nowHeld = fresh.filter((s) => s.state === 'held').map((s) => s.id);
      return prev.filter((id) => !nowHeld.includes(id));
    });
  }

  // Hold countdown.
  useEffect(() => {
    if (!hold) {
      setTimeLeft(null);
      return;
    }
    const tick = () => {
      const remaining = new Date(hold.expiresAt).getTime() - Date.now();
      setTimeLeft(Math.max(0, remaining));
      if (remaining <= 0) {
        setHold(null);
        setSelectedIds([]);
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [hold]);

  const orderedSeats = useMemo(() => (layout ? sortSeats(layout, seats) : []), [layout, seats]);

  const recommendations = useMemo(
    () =>
      layout && invitation
        ? recommendAdjacentSeats(layout, seats, Math.min(invitation.maxGuests, 2), needAccessible)
        : [],
    [layout, invitation, seats, needAccessible],
  );

  if (invitationState.status === 'validating' || loading) {
    return (
      <div role="status" aria-label="Loading seats">
        <Skeleton height="2rem" width="50%" />
        <Skeleton height="1rem" width="70%" style={{ marginBlockStart: 'var(--space-4)' }} />
      </div>
    );
  }

  if (invitationState.status !== 'loaded') {
    return <InvitationRecovery status={invitationState.status} />;
  }

  function toggleSeat(id: string) {
    if (hold) return; // frozen once held
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }

  async function handleHold() {
    if (selectedIds.length === 0) return;
    const res = await fixtureSeatRepository.holdSeats(selectedIds, invitation!.householdLabel);
    if (res.status === 'ok') {
      setHold(res.hold);
      setSelectedIds([]);
    } else if (res.status === 'conflict') {
      setConflicts(res.conflicts);
    }
  }

  async function handleConfirm() {
    if (!hold) return;
    setConflicts([]);
    const res = await fixtureSeatRepository.confirmSeats(hold);
    if (res.status === 'ok') {
      navigate(`/i/${invitationToken}/confirmation`);
    } else if (res.status === 'conflict') {
      setConflicts(res.conflicts);
      setHold(null);
    }
  }

  async function handleOrganizerPick() {
    const picked = recommendations.slice(0, 2).map((s) => s.id);
    if (picked.length) {
      const res = await fixtureSeatRepository.holdSeats(picked, invitation!.householdLabel);
      if (res.status === 'ok') setHold(res.hold);
    }
  }

  const minutes = timeLeft !== null ? Math.floor(timeLeft / 60000) : 0;
  const seconds = timeLeft !== null ? Math.floor((timeLeft % 60000) / 1000) : 0;

  return (
    <div className={styles.page}>
      <p className="eyebrow">Choose your seats</p>
      <h1>{layout?.name}</h1>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      {hold ? (
        <p className={styles.hold} role="status">
          Seats held for {minutes}:{String(seconds).padStart(2, '0')}. Confirm before time runs out.
        </p>
      ) : null}

      {conflicts.length > 0 ? (
        <p className={styles.error} role="alert">
          These seats were just taken: {conflicts.join(', ')}. Please choose others.
        </p>
      ) : null}

      <div className={styles.legend} aria-label="Seat legend">
        <span className={styles.swatchAvailable}>Available</span>
        <span className={styles.swatchSelected}>Selected</span>
        <span className={styles.swatchHeld}>Held</span>
        <span className={styles.swatchOccupied}>Occupied</span>
        <span className={styles.swatchReserved}>Reserved</span>
        <span className={styles.swatchAccessible}>Accessible</span>
      </div>

      {/* Visual map */}
      <div className={styles.stage} aria-hidden="true">
        Stage
      </div>
      <div className={styles.map} role="group" aria-label="Seat map">
        {layout?.rows.map((row) => (
          <div key={row} className={styles.row}>
            <span className={styles.rowLabel}>{row}</span>
            <div className={styles.seats}>
              {orderedSeats
                .filter((s) => s.row === row)
                .map((seat) => {
                  const selected = selectedIds.includes(seat.id);
                  return (
                    <button
                      key={seat.id}
                      type="button"
                      className={[
                        styles.seat,
                        seat.state === 'selected' || selected ? styles.selected : '',
                        seat.state === 'held' ? styles.held : '',
                        seat.state === 'occupied' ? styles.occupied : '',
                        seat.state === 'reserved' ? styles.reserved : '',
                        seat.accessible ? styles.accessible : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() => toggleSeat(seat.id)}
                      disabled={hold ? true : !(seat.state === 'available' || seat.accessible)}
                      title={`${seat.label}${seat.accessible ? ' (accessible)' : ''}`}
                    >
                      {seat.label}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      {/* Accessible list */}
      <section className={styles.listSection} aria-labelledby="seat-list-title">
        <h2 id="seat-list-title">Seat list</h2>
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={needAccessible}
            onChange={(e) => setNeedAccessible(e.target.checked)}
          />
          <span>Only show accessible seats</span>
        </label>
        {recommendations.length > 0 ? (
          <p className={styles.recommend}>
            Recommended adjacent seats: {recommendations.map((s) => s.label).join(', ')}
          </p>
        ) : null}
        <ul className={styles.list}>
          {orderedSeats.map((seat) => {
            const selectable = seat.state === 'available' || (seat.accessible && !hold);
            if (needAccessible && !seat.accessible) return null;
            return (
              <li key={seat.id}>
                <button
                  type="button"
                  className={styles.listButton}
                  onClick={() => toggleSeat(seat.id)}
                  disabled={hold ? true : !selectable}
                  aria-pressed={selectedIds.includes(seat.id)}
                >
                  {seat.label}
                  {seat.accessible ? ' (accessible)' : ''}
                  &nbsp;— {seat.state}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div className={styles.actions}>
        {hold ? (
          <Button onClick={handleConfirm}>Confirm seats</Button>
        ) : (
          <Button onClick={handleHold} disabled={selectedIds.length === 0}>
            Hold selected seats
          </Button>
        )}
        <Button variant="secondary" onClick={handleOrganizerPick} disabled={hold ? true : false}>
          Organizer, please choose for us
        </Button>
        <Button asChild variant="ghost">
          <Link to={`/i/${invitationToken}/rsvp`}>Back to RSVP</Link>
        </Button>
      </div>
    </div>
  );
}
