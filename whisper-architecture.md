# Dictum voice transcription architecture

## Summary

Dictum is currently a Next.js web prototype for radiologists. The requested direction is a standalone desktop application, with the website staying a synthetic-data mock while the architecture is designed. There is no PHI in the current prototype.

**Decisions:** keep the existing React/Next.js UI as a static front end, package it with **Tauri**, and run **Whisper locally through a `whisper.cpp` worker** in the desktop app. Support macOS on Apple Silicon and Intel, and Windows x64 (not Windows ARM64). Bundle the selected model with the desktop app. Hide the implementation behind a narrow dictation/transcription interface. The web build continues to use a mock implementation; the future desktop build supplies microphone capture and local inference. This fits a standalone app and avoids sending recorded audio to a remote service by default.

## Required desktop platforms

- **macOS and Windows are both required targets** for the standalone app: Apple Silicon and Intel Macs, plus 64-bit x86 Windows.
- **Windows ARM64 is not in scope.**
- **The Whisper model will be bundled** with the desktop application rather than downloaded at runtime.
- The architecture and release process must account for OS-specific microphone permission prompts, packaging, signing, updates, and native worker builds.
- Minimum supported macOS and Windows versions remain open decisions. Do not treat support for one platform's development machine as validation of the other.

This is a direction, not a production or compliance determination. The eventual radiology application may process sensitive patient information; no real patient audio or identifiers should be introduced until data handling, platform security, retention, and applicable healthcare requirements have been separately reviewed.

## Current state and intended boundary

The current app is a client-side Next.js App Router prototype. The worklist and draft interactions live in page state; the draft says it is not transmitted. The product notes explicitly exclude audio capture and transcription, and the site is statically exported for GitHub Pages.

For now:

- Keep the website a UI-only demonstration with synthetic studies and synthetic transcript text.
- Do not request microphone access, call any transcription service, or save audio/transcripts in browser storage.
- Do not add a server route or put service credentials in the front end.
- Keep any future voice action visibly marked as simulated until it is connected to a real implementation.

The UI should depend on a small application-level dictation contract, not on Tauri, audio APIs, or Whisper directly. The website can use a mock adapter; a later desktop build can provide a native adapter without redesigning the draft editor.

## Proposed component model

```mermaid
flowchart LR
  UI["Shared React UI<br/>worklist + editable draft"]
  Controller["Dictation controller<br/>state + orchestration"]
  Mock["Web mock adapter<br/>synthetic transcript only"]
  Bridge["Desktop bridge<br/>typed commands/events"]
  Shell["Tauri shell<br/>permissions + lifecycle"]
  Capture["Audio capture adapter"]
  Worker["Local Whisper worker<br/>whisper.cpp"]
  Model["Local model files"]

  UI --> Controller
  Controller --> Mock
  Controller --> Bridge
  Bridge --> Shell
  Shell --> Capture
  Shell --> Worker
  Worker --> Model
  Worker --> Shell
  Shell --> Bridge
  Bridge --> Controller
```

### Responsibilities

| Component | Responsibility |
|---|---|
| React UI | Show recording/transcription state, present the transcript in the existing editable draft, and require explicit user review. |
| Dictation controller | Coordinate start, stop, cancel, progress, result, and error states. Preserve existing draft text on errors. |
| Web mock adapter | Simulate the flow using a canned synthetic transcript. It must not access the microphone or make network requests. |
| Tauri shell | Own desktop permissions, process lifecycle, platform integration, and a narrow allowlisted IPC surface. |
| Audio capture adapter | Capture from the selected microphone and produce a temporary recording for the inference worker. |
| Whisper worker | Load a selected local model, transcribe audio, and return progress/result/error events. Keep model-specific behavior out of the UI. |

Use a typed controller contract conceptually equivalent to `start()`, `stopAndTranscribe()`, and `cancel()`, with status events for `recording`, `transcribing`, `completed`, and `error`. Keep the actual audio data out of ordinary UI state and logs. Desktop IPC should pass a recording handle or app-private temporary file reference rather than repeatedly copying a large audio payload through JSON.

## Dictation lifecycle and UX

1. **Idle:** the user can start a simulated recording in the web mock, or a real recording in the desktop app.
2. **Recording:** show a clear active indicator and an explicit stop/cancel action. The desktop implementation requests microphone permission and reports denial or device errors.
3. **Transcribing:** show progress or an indeterminate busy state; allow cancellation if the worker supports it.
4. **Review:** place the transcript into the editable draft. Never silently replace existing text; append only with clear behavior or ask the user before replacing.
5. **Error/cancel:** retain the current draft and show a useful retry path. Do not imply that a transcript was saved.
6. **Save:** keep the existing explicit save action. Do not auto-submit, sign, or transmit a dictated report.

Start with stop-then-transcribe (batch) behavior. Streaming partial text can be considered after measuring whether the latency benefit is worth its added synchronization, cancellation, and partial-result complexity.

Radiology transcription needs careful review for laterality, measurements, negation, anatomy, and specialty terms. Transcription is a draft aid, not a clinical validation step. The UI must make review/editing obvious and must not present model output as verified.

## Desktop and inference choices

### Tauri vs. Electron

| Option | Benefits | Trade-offs |
|---|---|---|
| **Tauri (selected)** | Uses the existing web UI in a desktop webview; Rust can own OS permissions and native worker lifecycle; supports building separate macOS and Windows desktop packages; generally a smaller shell than bundling Chromium and Node. | Adds a Rust/native build toolchain; each OS and CPU architecture needs its own packaging, signing, permission, and native debugging validation. The Whisper worker and bundled model add their own size and distribution work. |
| Electron | Mature desktop JavaScript ecosystem and familiar Node integration; broad library compatibility. | Larger runtime footprint; Node and native modules increase packaging and update surface. It still needs a local inference integration and platform-specific validation. |

Tauri is selected for this project; validate its webview and audio capture behavior on **all three targets: macOS Apple Silicon, macOS Intel, and Windows x64**. If platform coverage or a required native package becomes a blocker on any target, revisit Electron before investing in shell-specific features.

The project already uses static export for its website. Tauri's Next.js guidance also requires static assets rather than a Next server, so the overall deployment shape aligns. That published Tauri guide is explicitly based on Next.js 14.2.3, while this repository uses Next.js 16.5.0; validate the current export and asset behavior in a small compatibility spike on both macOS and Windows before committing to packaging details.

### Local Whisper vs. hosted transcription

| Option | Benefits | Trade-offs |
|---|---|---|
| **Local `whisper.cpp` (selected)** | Audio can remain on the device; supports an offline desktop direction; does not require user API credentials or an always-on server. | Bundled model size, CPU/GPU performance, memory, platform builds, and transcript quality need measurement. On-device does not by itself make an application secure or compliant. |
| Hosted API | Simple inference operations and model updates; potentially faster or higher quality depending on model and network. | Requires network connectivity and a service credential boundary; audio leaves the device; introduces vendor, privacy, retention, availability, and cost decisions. A browser must never hold a privileged API key. |

Keep the provider behind the same controller so a hosted adapter remains a possible later option, but do not build it now. If hosted transcription is revisited, evaluate current model/API lifecycle, contractual protections, data retention, and suitability for the eventual data class before sending real recordings. Current OpenAI speech-to-text documentation recommends `gpt-transcribe` for recorded audio and identifies `whisper-1` as deprecated with a February 26, 2027 shutdown date; “Whisper” should therefore be specified as either the local Whisper model/runtime or a particular hosted API/model, not assumed to be the same product.

For a local inference spike, use `whisper.cpp` as an isolated worker/sidecar behind a Rust/Tauri command boundary rather than exposing native calls to React. This keeps crashes, model loading, and platform-specific inference code out of the UI process. Bundle the chosen model with each desktop package; validate redistribution terms and installer/update size before selecting the model. Benchmark candidate models on representative, synthetic and de-identified radiology speech before selecting one.

### Cross-platform build and validation

Treat each supported OS/architecture pair as a distinct release target:

| Target | Build and release considerations |
|---|---|
| macOS Apple Silicon | Build and test the Tauri app and `whisper.cpp` worker for Apple Silicon. Bundle the model; validate microphone permission prompts, app signing/notarization, installer or updater behavior, and model access from the packaged app. |
| macOS Intel | Build and test a separate Tauri app and worker for Intel. Bundle the model; validate microphone permission prompts, app signing/notarization, installer or updater behavior, and model access from the packaged app. |
| Windows x64 | Build and test the Tauri app and worker for x64. Bundle the model; validate microphone privacy permissions, code signing, installer or updater behavior, and model access from the packaged app. Windows ARM64 is excluded. |

Keep the desktop bridge API the same across targets; isolate OS-specific permission and audio-device behavior in native adapters. Build the sidecar for each selected target triple and package it with the matching desktop artifact and model. Test at least one clean install and a packaged transcription flow on all three targets; a shared web UI test alone does not establish desktop microphone or native-worker support.

The first platform spike should compare audio capture and worker startup across the three targets before selecting minimum OS versions. Model acceleration may differ by device and OS, so benchmark the same candidate model on representative minimum-spec machines rather than assuming equivalent performance.

## Data boundaries and safety requirements

- Current web prototype: synthetic data only; no microphone, network transcription, or browser persistence.
- Future desktop capture: hold recordings only in app-private temporary storage, avoid logging audio/transcripts, and delete temporary audio after completion/cancel or on startup recovery. Confirm deletion and crash-recovery behavior in implementation.
- Future transcript storage: separate from the current UI session state; make persistence explicit and user-triggered. Decide local database format, encryption, backup, retention, and deletion policy before storing clinical content.
- Treat model output as untrusted text for display and editing. Escape/render as text, never execute it or treat it as instructions.
- Do not add telemetry containing audio, transcript content, patient identifiers, or study identifiers.
- Before any real patient use: conduct a threat model and security/privacy/compliance review for the actual deployment, model distribution, updates, crash reporting, local storage, and operating-system permissions. “No PHI currently” is not a future authorization to process PHI.

## Suggested delivery sequence

1. **Platform compatibility:** select minimum macOS and Windows versions and verify the Tauri static-export setup on all three targets.
2. **Web mock:** add only the simulated state flow and synthetic transcript behavior; retain the existing non-persistence and no-audio guarantees.
3. **Desktop packaging spike:** test the static Next export in Tauri on macOS Apple Silicon, macOS Intel, and Windows x64, including asset paths, microphone permissions, signing, installer behavior, and bundled model loading.
4. **Inference spike:** build and benchmark `whisper.cpp` model/runtime options on all three targets with synthetic or properly de-identified radiology-style audio; measure latency, memory, package size, and correction burden.
5. **Production design:** decide platform coverage, model updates, audio retention, local transcript storage, support/diagnostics, and security/compliance controls before connecting real clinical workflows.

## Open decisions

- Which minimum macOS and Windows versions must the first release support?
- Which quantized model meets acceptable accuracy and latency on the minimum supported device?
- What installer-size and update-size limits should the bundled model meet?
- Does the first real transcription release need streaming partial results, or is batch transcription sufficient?
- When the app later stores actual studies/drafts, what local persistence, encryption, backup, and deletion behavior is required?
- Which clinical validation and operational approvals are prerequisites for any real patient use?

## References

- [Tauri Next.js frontend guide](https://v2.tauri.app/start/frontend/nextjs/) — static-export integration; guide states it is accurate as of Next.js 14.2.3.
- [Tauri sidecars](https://v2.tauri.app/develop/sidecar/) — packaging and invoking architecture-specific external binaries.
- [`whisper.cpp`](https://github.com/ggml-org/whisper.cpp) — C/C++ implementation of Whisper; verify the current license and model-weight terms for the chosen distribution.
- [OpenAI speech-to-text guide](https://developers.openai.com/api/docs/guides/speech-to-text) — current hosted transcription workflow and model lifecycle.
