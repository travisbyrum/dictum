# Voice transcription architecture

The website remains a synthetic-only mock. The desktop design packages the shared UI with Tauri and runs Whisper locally; it does not send audio to a hosted transcription service.

```mermaid
flowchart LR
  subgraph Web["Website mock"]
    WebUI["Shared React UI"]
    Mock["Mock dictation adapter<br/>synthetic transcript only"]
    WebUI --> Mock
  end

  subgraph Desktop["Tauri desktop app"]
    UI["Shared React UI<br/>recording · transcribing · review"]
    Controller["Dictation controller"]
    Bridge["Typed desktop bridge"]
    Shell["Tauri / Rust shell<br/>permissions · lifecycle"]
    Capture["Microphone capture"]
    Temp["App-private temporary audio"]
    Worker["whisper.cpp worker"]
    Model["Bundled Whisper model"]
    Draft["Editable dictation draft"]

    UI --> Controller
    Controller --> Bridge
    Bridge --> Shell
    Shell --> Capture
    Capture --> Temp
    Temp --> Worker
    Worker --> Model
    Worker --> Bridge
    Bridge --> Controller
    Controller --> Draft
  end

  Targets["Release targets<br/>macOS Apple Silicon · macOS Intel · Windows x64"]
  Desktop -. packages for .-> Targets
```

## Flow and boundaries

- On the website, controls may demonstrate the flow with canned synthetic text; they do not request microphone access, record audio, or call a transcription service.
- In the desktop app, Tauri owns microphone permissions and audio/worker lifecycle. The worker transcribes locally using the bundled model.
- The transcript becomes editable draft text for user review. It is not automatically saved, submitted, or treated as verified.
- Keep audio temporary and out of UI state and logs. Define deletion, transcript persistence, signing, update, and minimum-OS policies before production use.
- macOS targets are Apple Silicon and Intel; Windows target is x64 only. Windows ARM64 is out of scope.
