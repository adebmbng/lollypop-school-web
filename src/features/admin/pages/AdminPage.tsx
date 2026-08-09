import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import styles from './AdminPage.module.css';

export default function AdminPage() {
  return (
    <section className={styles.page} aria-labelledby="admin-title">
      <p className="eyebrow">Organizer access</p>
      <h1 id="admin-title">Admin workspace</h1>
      <p className={styles.intro}>
        This is the organizer page: <code>/admin</code>. Invitation-code issuance is not connected
        yet because organizer authentication and roles are still awaiting confirmation.
      </p>
      <p className={styles.notice} role="status">
        Codes will be issued from a protected server-side invitation workspace once that access is
        enabled. No invitation, RSVP, seating, or graduate data is exposed here today.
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
