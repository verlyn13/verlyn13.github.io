---
id: page_scopecam
type: page
source_file: projects/scopecam.html
source_selector: main
route: /projects/scopecam.html
content_hash: 30a52c2d3da9bd155a8a4fd55452f18eee12e2eb0e9cf2389202b6a122640714
html_hash: 6279fa1b842da3c96954dc34d7bdfebda8b794e3a21b114f6f0c24d1ac28ec5b
normalizer_version: 1
sync_direction: html_to_markdown
protected_fields: [id, type, source_file, source_selector, normalizer_version]
---

← Back to work

# ScopeCam

An Android app for USB microscopes

A friend wanted to use a USB microscope with customers at his small business. I built ScopeCam so he could see the live picture on Android, take photos and record video.

It's written in Kotlin with Jetpack Compose, and a C++ camera engine handles the USB video.

Sometimes the app froze when I unplugged the camera and plugged it back in.

## Why the app froze

Before the app could open the camera again, it had to stop the old preview. With the camera gone, the C++ code could wait forever for a USB transfer to finish.

I put a time limit on that wait. If the old preview won’t stop, the app sets it aside and opens a fresh connection. The old one can still tie up resources until the app restarts.

When I repeated the test on a physical device, the picture came back and the app kept responding. I haven’t tested a wide range of hardware.

## Where it stands

I sent my friend the first signed build in June 2026. He has the third version now, and I’m waiting to hear how it works for him. The source is private, and I haven’t released the app widely.

[Email me about ScopeCam](mailto:jeffrey@jvjohnson.dev?subject=ScopeCam)
