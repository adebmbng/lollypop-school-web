import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import {
  ActionGroup,
  GuestPageFrame,
  JourneyProgress,
  KeepsakeCard,
  StoryIntro,
  StoryState,
  TrustPanel,
} from '@/components/story';
import { clearDraft, loadDraft, saveDraft } from '../rsvpDraft';
import type { RsvpDetails, RsvpAnswer } from '../schema';
import { buildSubmission, validateRsvp } from '../rsvpValidation';
import { invitationRepository } from '@/lib/api/repositories';
import { useInvitation } from '../useInvitation';
import { InvitationRecovery } from '../components/InvitationRecovery';
import { tokenScopeLabel } from '../tokens';
import styles from './RsvpPage.module.css';

type Step = 'attending' | 'guests' | 'details' | 'review';

const EMPTY_DETAILS: RsvpDetails = {
  mealChoice: 'classic',
  allergies: '',
  mobilityAssistance: false,
  note: '',
};

export default function RsvpPage() {
  const { invitationToken = '' } = useParams();
  const navigate = useNavigate();
  const invitationState = useInvitation(invitationToken);

  const [step, setStep] = useState<Step>('attending');
  const [answer, setAnswer] = useState<RsvpAnswer | null>(null);
  const [confirmedGuestIds, setConfirmedGuestIds] = useState<string[]>([]);
  const [details, setDetails] = useState<RsvpDetails>(EMPTY_DETAILS);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const invitation = invitationState.status === 'loaded' ? invitationState.invitation : null;
  const scope = invitation ? tokenScopeLabel(invitation.invitationTokenHash) : '';

  // Restore draft once invitation is known.
  useEffect(() => {
    if (!invitation) return;
    loadDraft(invitationToken).then((draft) => {
      if (!draft) return;
      setAnswer(draft.answer ?? null);
      setConfirmedGuestIds(draft.confirmedGuestIds);
      setDetails(draft.details);
    });
  }, [invitation, invitationToken]);

  // Autosave non-sensitive draft on change.
  useEffect(() => {
    if (!invitation || answer === null) return;
    saveDraft(invitationToken, {
      answer,
      confirmedGuestIds,
      details,
      savedAt: new Date().toISOString(),
    });
  }, [invitation, invitationToken, answer, confirmedGuestIds, details]);

  const problems = useMemo(
    () =>
      invitation && answer
        ? validateRsvp(answer, confirmedGuestIds, details, invitation.maxGuests)
        : [],
    [invitation, answer, confirmedGuestIds, details],
  );

  if (invitationState.status === 'validating' || !invitation) {
    return (
      <StoryState
        kind="loading"
        title="Loading your response"
        description="Keeping your private RSVP path ready."
      />
    );
  }

  if (invitationState.status !== 'loaded') {
    return <InvitationRecovery status={invitationState.status} />;
  }

  const steps: { key: Step; label: string }[] = [
    { key: 'attending', label: 'Attending' },
    { key: 'guests', label: 'Guests' },
    { key: 'details', label: 'Details' },
    { key: 'review', label: 'Review' },
  ];
  const stepIndex = steps.findIndex((s) => s.key === step);

  function handleStepSelect(key: string) {
    const targetIndex = steps.findIndex((s) => s.key === key);
    if (targetIndex >= 0 && targetIndex <= stepIndex) setStep(key as Step);
  }

  const canContinue =
    step === 'attending'
      ? answer !== null
      : step === 'guests'
        ? answer === 'no' || confirmedGuestIds.length > 0
        : step === 'details'
          ? problems.filter((p) => p.field === 'details').length === 0
          : true;

  async function handleSubmit() {
    if (!invitation || !answer) return;
    setSubmitting(true);
    setError(null);
    try {
      const submission = buildSubmission(
        answer,
        confirmedGuestIds,
        details,
        invitation.maxGuests,
        scope,
      );
      await invitationRepository.submitRsvp(invitationToken, submission);
      await clearDraft(invitationToken);
      navigate(`/i/${invitationToken}/confirmation`);
    } catch {
      setError('Something went wrong. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <GuestPageFrame
      theme="invitation"
      ariaLabelledBy="rsvp-title"
      routeCode="INVITE / 02"
      routeLabel="RSVP steps"
      nextStep={
        <p>
          {answer === 'yes'
            ? 'After you submit, we’ll guide you to seat selection.'
            : answer === 'no'
              ? 'After you submit, we’ll save the response and show your confirmation.'
              : 'Once the RSVP is complete, the next stop is seats or confirmation.'}
        </p>
      }
    >
      <StoryIntro
        eyebrow="RSVP"
        title={<span id="rsvp-title">Your response</span>}
        lead="Four small steps, with your family’s details kept private from beginning to end."
      />

      <JourneyProgress
        ariaLabel="RSVP steps"
        steps={steps.map((s, i) => ({
          key: s.key,
          label: s.label,
          status: i === stepIndex ? 'current' : i < stepIndex ? 'complete' : 'upcoming',
        }))}
        onStepSelect={handleStepSelect}
      />

      <KeepsakeCard tone="coral">
        <div className={styles.body}>
          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : null}

          {step === 'attending' ? (
            <fieldset className={styles.fieldset}>
              <h2 className={styles.stepHeading}>Start with the big answer</h2>
              <legend>Will you attend?</legend>
              <div className={styles.choiceRow}>
                {(['yes', 'no'] as RsvpAnswer[]).map((value) => (
                  <label key={value} className={styles.choice}>
                    <input
                      type="radio"
                      name="attending"
                      value={value}
                      checked={answer === value}
                      onChange={() => setAnswer(value)}
                    />
                    <span>
                      {value === 'yes' ? 'Yes, we&apos;ll be there' : 'No, we can&apos;t make it'}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}

          {step === 'guests' && answer === 'no' ? (
            <p className={styles.note}>
              We&apos;re sorry to miss you. Let&apos;s get your details set.
            </p>
          ) : null}

          {step === 'guests' && answer === 'yes' ? (
            <fieldset className={styles.fieldset}>
              <h2 className={styles.stepHeading}>Who is coming along?</h2>
              <legend>Confirm up to {invitation.maxGuests} guests</legend>
              {invitation.guests.map((g) => (
                <label key={g.id} className={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={confirmedGuestIds.includes(g.id)}
                    disabled={
                      !confirmedGuestIds.includes(g.id) &&
                      confirmedGuestIds.length >= invitation.maxGuests
                    }
                    onChange={() =>
                      setConfirmedGuestIds((ids) =>
                        ids.includes(g.id) ? ids.filter((id) => id !== g.id) : [...ids, g.id],
                      )
                    }
                  />
                  <span>{g.firstName}</span>
                </label>
              ))}
            </fieldset>
          ) : null}

          {step === 'details' ? (
            <fieldset className={styles.fieldset}>
              <h2 className={styles.stepHeading}>A few details for a warm welcome</h2>
              <legend>Anything we should know?</legend>
              <label className={styles.field}>
                <span>Meal choice</span>
                <select
                  value={details.mealChoice}
                  onChange={(e) =>
                    setDetails((d) => ({
                      ...d,
                      mealChoice: e.target.value as RsvpDetails['mealChoice'],
                    }))
                  }
                >
                  <option value="classic">Classic</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="none">No meal needed</option>
                </select>
              </label>
              <label className={styles.field}>
                <span>Dietary allergies (optional)</span>
                <input
                  type="text"
                  value={details.allergies}
                  maxLength={280}
                  onChange={(e) => setDetails((d) => ({ ...d, allergies: e.target.value }))}
                />
              </label>
              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={details.mobilityAssistance}
                  onChange={(e) =>
                    setDetails((d) => ({ ...d, mobilityAssistance: e.target.checked }))
                  }
                />
                <span>I&apos;d like mobility or accessibility assistance</span>
              </label>
              <label className={styles.field}>
                <span>Optional note</span>
                <textarea
                  rows={3}
                  value={details.note}
                  maxLength={500}
                  onChange={(e) => setDetails((d) => ({ ...d, note: e.target.value }))}
                />
              </label>
            </fieldset>
          ) : null}

          {step === 'review' ? (
            <>
              <h2 className={styles.stepHeading}>Review your response</h2>
              <Review
                answer={answer!}
                confirmedGuestIds={confirmedGuestIds}
                details={details}
                invitation={invitation}
              />
            </>
          ) : null}

          <ActionGroup ariaLabel="RSVP navigation" align="end">
            {stepIndex > 0 ? (
              <Button variant="ghost" onClick={() => setStep(steps[stepIndex - 1].key)}>
                Back
              </Button>
            ) : (
              <Button asChild variant="ghost">
                <Link to={`/i/${invitationToken}`}>Back to invitation</Link>
              </Button>
            )}
            {stepIndex < steps.length - 1 ? (
              <Button onClick={() => setStep(steps[stepIndex + 1].key)} disabled={!canContinue}>
                Continue
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={submitting}>
                {submitting ? 'Submitting…' : 'Submit response'}
              </Button>
            )}
          </ActionGroup>
        </div>
      </KeepsakeCard>

      <TrustPanel title="Your response stays private">
        <p>
          We use your response to prepare the welcome, seating, and accessibility support for your
          household. You can update it before the deadline.
        </p>
      </TrustPanel>
    </GuestPageFrame>
  );
}

function Review({
  answer,
  confirmedGuestIds,
  details,
  invitation,
}: {
  answer: RsvpAnswer;
  confirmedGuestIds: string[];
  details: RsvpDetails;
  invitation: { maxGuests: number; guests: { id: string; firstName: string }[] };
}) {
  const names =
    answer === 'no' ? [] : invitation.guests.filter((g) => confirmedGuestIds.includes(g.id));
  return (
    <dl className={styles.review}>
      <div>
        <dt>Attending</dt>
        <dd>{answer === 'yes' ? 'Yes' : 'No'}</dd>
      </div>
      {answer === 'yes' ? (
        <div>
          <dt>Guests</dt>
          <dd>{names.length ? names.map((n) => n.firstName).join(', ') : 'None'}</dd>
        </div>
      ) : null}
      <div>
        <dt>Meal</dt>
        <dd>{details.mealChoice}</dd>
      </div>
      <div>
        <dt>Allergies</dt>
        <dd>{details.allergies || 'None'}</dd>
      </div>
      <div>
        <dt>Assistance</dt>
        <dd>{details.mobilityAssistance ? 'Yes' : 'No'}</dd>
      </div>
      {details.note ? (
        <div>
          <dt>Note</dt>
          <dd>{details.note}</dd>
        </div>
      ) : null}
    </dl>
  );
}
