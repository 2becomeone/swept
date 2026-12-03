# Swept — Solo Developer Application (Looking for Contributors)

> **Built by a solo developer — looking for qualifying contributors who want to help build Swept!**
> Swept is currently in **early public testing** (updated daily until full release) — some features may not work as intended on every PC. Early testers get **1 year free of Swept Pro + Swift AI** when Swept fully releases.
> Want to contribute, join the project, or report a bug? Contact **sweptsupport@gmail.com**.
>
> **Project started: November 30, 2026** — built solo, in public. Live counters (downloads, stars, page views) are on the [homepage](https://2becomeone.github.io/swept/).

**The honest Windows toolbox & offline AI PC-Fixer IDE** — clean, monitor, diagnose, and repair your PC locally with zero telemetry, no scare tactics, and explicit permission before any change runs.

## Download

Get the latest release from the [Releases page](https://github.com/2becomeone/swept/releases):

- **Swept-setup.exe** — installer (recommended)
- **Swept-portable.exe** — no install needed

Verify your download against `SHA256SUMS.txt` attached to the release.

## What makes Swept different

- **Offline AI PC-Fixer IDE (not just a read-only chatbot)** — Run a one-click **Deep PC Error Scan** (Win32 Safe Mode detection, broken Device Manager drivers with Code 10/28/31/39/43/52 & INF names, 72h Event Viewer crashes, BSOD minidumps, `setupapi.dev.log`, `CBS.log`, stopped services) and fix real issues using **PowerShell, Python, Windows CLI (`pnputil`, `sfc`, `dism`, `bcdedit`, `sc`, `netsh`), and log readers**. Every step pauses on a **Permission Card** explaining *why* Swift needs permission and showing the exact command before you click Allow. Optional local models (Phi-4-mini MIT, Qwen3-4B-Instruct Apache-2.0, or Qwen2.5-Coder-14B Apache-2.0 — auto-matched to your RAM) run 100% offline on `127.0.0.1`.
- **Live 1s Task-Manager Telemetry + Network Visibility** — Real-time 1-second CPU, GPU, RAM, disk I/O, and network sparklines, a 60-second **What Just Spiked?** micro-stutter culprit recorder, live 2s Processes, and a traffic-free **Who Is Phoning Home?** Socket-to-PID TCP/UDP network inspector.
- **127 Reversible Windows Tweaks & 35+ Native Tools** — 86-rule honest Cleaner, MFT-speed Disk Analyzer, **Smart Dev & Build Cache Reclaimer** (`node_modules`, Cargo `target/`, Python `.venv`, `.next`, `.gradle`, `.NET obj/`, Unity/Unreal — project-marker verified & Recycle-Bin-only), **Display Refresh-Rate & Gaming FPS Setup Audit** (catches 144Hz/240Hz monitors stuck at 60Hz, RAM XMP/single-channel, mouse acceleration, Game Mode, HAGS, VRR), **Battery & Modern Standby Sleep-Drain Detective**, **Pre/Post App Installer Diff Snapshot**, **Real Windows Boot-Time Profiler**, Duplicates & Similar Photos, 127 snapshotted Tweaks across 9 categories (with Dry-Run & drift detection), Safe AppX Debloat, Optional Services, Hosts Blocker, Locked-File Unlocker, Explorer Context-Menu Manager, DNS Benchmark & Ping/Jitter Test, and more.
- **Safety engineering, not promises** — **579 Rust tests** (540 passing unit tests including 145+ explicit safety-guard assertions + 39 live-machine probes): Recycle-Bin-only personal file & build-cache deletion, snapshot-gated cleaning, backup-first registry & tweak rollback, hard Rust blocklist refusing disk wipes / OS deletion / remote pipe-to-shell / credential vaults, strictly allowlisted `ms-settings:` launchers, and a local audit journal for every mutation and AI command.

Swept is closed-source commercial software. The free edition is the complete manual toolbox; Pro ($19.99/year Founder price) adds scheduled automation and background tray cleaning. Website: [https://2becomeone.github.io/swept/](https://2becomeone.github.io/swept/).
