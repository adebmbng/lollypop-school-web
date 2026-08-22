import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Skeleton } from '@/components/primitives/Skeleton';
import { NotFoundPage } from './not-found';

const HomePage = lazy(() => import('@/features/event/pages/HomePage'));
const SchedulePage = lazy(() => import('@/features/schedule/pages/SchedulePage'));
const VenuePage = lazy(() => import('@/features/event/pages/VenuePage'));
const PrivacyPage = lazy(() => import('@/features/event/pages/PrivacyPage'));
const AccessibilityPage = lazy(() => import('@/features/event/pages/AccessibilityPage'));
const OfflinePage = lazy(() => import('@/features/event/pages/OfflinePage'));
const RsvpEntryPage = lazy(() => import('@/features/invitation/pages/RsvpEntryPage'));
const InvitationPage = lazy(() => import('@/features/invitation/pages/InvitationPage'));
const RsvpPage = lazy(() => import('@/features/invitation/pages/RsvpPage'));
const ConfirmationPage = lazy(() => import('@/features/invitation/pages/ConfirmationPage'));
const SeatsPage = lazy(() => import('@/features/seating/pages/SeatsPage'));
const GraduateProfilePage = lazy(() => import('@/features/profile/pages/GraduateProfilePage'));
const ScannerPage = lazy(() => import('@/features/profile/pages/ScannerPage'));
const JourneyStudioPage = lazy(() => import('@/features/journey-studio/pages/JourneyStudioPage'));
const AdminPage = lazy(() => import('@/features/admin/pages/AdminPage'));

// The playground ships only in development; the dead branch is tree-shaken
// from the production bundle.
const PlaygroundPage = import.meta.env.DEV ? lazy(() => import('./playground')) : null;

function PageFallback() {
  return (
    <div role="status" aria-label="Loading page">
      <Skeleton height="2.75rem" width="55%" />
      <Skeleton height="1rem" width="85%" style={{ marginBlockStart: 'var(--space-5)' }} />
    </div>
  );
}

/** Public routes. Token-gated and organizer routes join in later phases. */
export function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/venue" element={<VenuePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/accessibility" element={<AccessibilityPage />} />
        <Route path="/offline" element={<OfflinePage />} />
        <Route path="/rsvp" element={<RsvpEntryPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/i/:invitationToken" element={<InvitationPage />} />
        <Route path="/i/:invitationToken/rsvp" element={<RsvpPage />} />
        <Route path="/i/:invitationToken/seats" element={<SeatsPage />} />
        <Route path="/i/:invitationToken/confirmation" element={<ConfirmationPage />} />
        <Route path="/g/:profileToken" element={<GraduateProfilePage />} />
        <Route path="/scan" element={<ScannerPage />} />
        <Route path="/studio" element={<JourneyStudioPage />} />
        {PlaygroundPage ? <Route path="/playground" element={<PlaygroundPage />} /> : null}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
