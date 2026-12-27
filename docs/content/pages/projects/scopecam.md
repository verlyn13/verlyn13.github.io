---
id: page_scopecam
type: page
source_file: projects/scopecam.html
source_selector: main
route: /projects/scopecam.html
content_hash: 21843c0139a76f64f719dc061d36dc529174fd637ee97afc1e1de202e5d1f2db
html_hash: 6ef59015fe7b5894fe9f521d838e2965c609b857c6f51d07f1c9bdf5ce9377a5
normalizer_version: 1
sync_direction: html_to_markdown
protected_fields: [id, type, source_file, source_selector, normalizer_version]
---

← Back to work

[Work](/projects/) · Native Android and physical-device engineering

# ScopeCam

Private Android UVC microscope application

Third version, awaiting feedback

## Summary

ScopeCam is a private proprietary Android application and multi-module camera runtime for UVC USB microscope cameras. It combines a Jetpack Compose interface, Kotlin orchestration, and a C++/JNI camera engine.

## Where it stands

Testing on a physical device verified recovery from a camera-replug deadlock without a new application-not-responding failure. I built the app for a friend whose small business planned to use it with customers. The first signed build went out in June 2026, and a third version is with him now. I am waiting for his feedback.

## Technical decision

The application separates Android UI and Kotlin orchestration from a C++/JNI camera engine. Debug and QA builds include local diagnostics, while release builds bind a no-op implementation instead of starting that service.

## Current limit

The source is private and the application is not broadly released. Hardware coverage remains limited, and a timed-out camera recovery can still require a process restart.

## Technical shape

### Android and native camera stack

- Android, Kotlin, Jetpack Compose, and a foreground camera service.
- C++20 JNI/NDK engine built with CMake for ARM64 and ARMv7.
- Vendored `libusb`, `libuvc`, and `libjpeg-turbo` linked into the native engine.
- Room and MediaStore persistence with descriptor-first UVC handling.

### Scoped render-path optimization

An `AHardwareBuffer`-backed triple-buffer path uses EGLImage texture binding and fence synchronization to avoid an additional CPU copy between the native frame buffer and GPU texture. This is a boundary-specific optimization, not an end-to-end zero-copy claim.

### Evidence-oriented diagnostics

Debug and QA builds expose local telemetry, snapshots, and protected diagnostic actions. Release builds use a no-op implementation, so this is not a production REST-service claim.

### Specification and handback discipline

A repository operating contract separates source validation from physical-device evidence. Specialized workflows return explicit PASS or FAIL handbacks with the observation method, unresolved risks, and the next responsible actor, so a static check cannot silently stand in for USB negotiation or camera behavior.

## What the work demonstrates

- Native Android, Kotlin, C++, JNI, and NDK systems engineering.
- USB lifecycle and physical-device integration.
- Cross-boundary concurrency and teardown debugging.
- Specification-driven, cross-tool agent workflows with evidence-preserving handbacks.
- Evidence-oriented diagnostics and device verification.
- Staying with one real user's problem across three versions.

## Interested in this work?

Happy to discuss the public-safe engineering case study, verification approach, and documented limits.

Email me about this →
