import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import styles from './AdminPage.module.css';

export default function AdminPage() {
  return (
    <section className={styles.page} aria-labelledby="admin-title">
      <p className="eyebrow">Organizer access</p>
      <h1 id="admin-title">Admin workspace</h1>
      <p className={styles.intro}>
        The operational dashboard is not connected yet. This route is intentionally locked while
        organizer roles, authentication, and audit rules are confirmed.
      </p>
      <p className={styles.notice} role="status">
        No invitations, RSVP responses, seating data, or graduate records are shown here. A real
        server-side role check must be enabled before those tools are exposed.
      </p>
      <div className={styles.actions}>
        <Button asChild>
          <Link to="/">Back to the event</Link>
        </Button>
        <Button asChild variant="secondary">
          <a href="mailto:info@lollypoppreschool.com">Contact the school</a>
        </Button>
      </div>
    </section>
  );
}
