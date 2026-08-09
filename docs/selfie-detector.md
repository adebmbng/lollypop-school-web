# Selfie-reveal face detector — selection decision

Status: **decision/groundwork only — no feature code is built.** This documents
the recommended on-device face-presence/count detector for the optional selfie
reveal (Phase 6), so the organizer can approve the feature and its
plain-language camera copy. Nothing here activates the camera.

## Requirement recap (development-task.md)

The selfie reveal may perform **on-device face presence/count detection only**.
It must not identify a child, compare biometric embeddings, upload camera
frames, or persist a photo. It is theatrical, not security: it verifies two
faces are in a live frame while the guest already holds a valid token.

## Recommended detector: MediaPipe Tasks — Face Detector

- **Library:** `@mediapipe/tasks-vision` (FaceDetector task).
- **License:** Apache 2.0.
- **What it does:** local, model-based **face detection** (bounding box + face
  landmarks). It does **not** do identity recognition, embeddings, or
  comparison. It can report how many faces are present and how stable they
  are — exactly the two-face presence/count requirement.
- **Runtime:** browser WebAssembly/WebGL; **runs entirely on-device**. No
  frames, tensors, or detections leave the browser. No network upload, no
  logging of faces.
- **Bundle weight:** the task WASM + model is on the order of 1–3 MB
  (compressed). Because of this, it must be **lazy-loaded only after the user
  explicitly starts the camera** (never in the initial bundle).
- **Browser support:** recent versions of Chrome, Edge, Firefox, and Safari
  with WebAssembly + WebGL. Verify against the current MediaPipe docs at
  implementation time; provide the existing "continue without camera" path for
  unsupported browsers.

## Why not alternatives

- **`face-api.js` / `@vladmandic/face-api`:** popular, but heavier
  TensorFlow.js-based stack; `@vladmandic` fork is the maintained one. If the
  organizer prefers it, it is a viable MIT-licensed fallback, but MediaPipe
  Tasks is the lighter, actively maintained default.
- **Native `BarcodeDetector`-style APIs:** there is no native face-count API
  in browsers, so a library is required.

## Local-only + privacy guarantees to verify at implementation

1. All detection runs in the page; no `fetch`/`sendBeacon` from the detector.
2. No frame is captured, cached, logged, or persisted (network inspection test
   in the phase's acceptance).
3. Camera tracks are stopped on success, cancel, navigation, tab-hide, and
   unmount.
4. Reduced-motion and screen readers get a simple status-based experience.
5. A user with camera disabled/unavailable still reaches the profile via the
   QR token — the selfie is optional delight only.

## Decision

- **Default:** MediaPipe Tasks FaceDetector (Apache 2.0, local-only), lazy-loaded
  after explicit camera intent.
- **License/browser/weight** to be re-confirmed against current official docs
  before the feature is implemented.
- **Blocker:** the feature itself (consent screen, state machine, detector
  integration, tests) is not built until the organizer confirms they want it
  and approves the plain-language camera copy (development-task.md Phase 6).
