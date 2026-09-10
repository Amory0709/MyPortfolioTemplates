# Optional demo recorder

Start the normal static server, then open `http://localhost:4173/?demo=record` and click **Record 22-second demo**. The recorder uses the same insertion and camera animations as normal browsing and downloads a silent WebM directly. No upload endpoint, microphone, desktop capture or recording server is required.

This optional tool needs browser support for `MediaRecorder` and canvas `captureStream()`. It records the local 3D canvas and page, not cross-origin interactive iframe contents. Recordings are generated files and are not committed to the template repository.
