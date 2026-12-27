---
id: page_dicee
type: page
source_file: projects/dicee.html
source_selector: main
route: /projects/dicee.html
content_hash: 3b7195d0ee867dded9b27a112dd708870d13f2b2aef5c240d731a494e3f9abe8
html_hash: 12690502ce55bc910b328acf31adbc8661c8d782ada51e5d089f6f3b94cc62d4
normalizer_version: 1
sync_direction: html_to_markdown
protected_fields: [id, type, source_file, source_selector, normalizer_version]
---

← Back to work

[Supporting work](/projects/) · Deployed web application

# Dicee

Family-friendly multiplayer game for mobile browsers

Live public deployment

dicee.games →

## Summary

Dicee is a family-friendly multiplayer dice game that runs in a mobile browser without an app install. Its game engine is written in Rust and compiled to WebAssembly.

The deployed system combines a SvelteKit interface with Cloudflare Durable Objects and WebSockets for real-time room state.

## Strongest proof

Both the [live deployment](https://dicee.games/) and the [public source](https://github.com/verlyn13/dicee) are available for review.

## Technical decision

The rules engine is written in Rust and compiled to WebAssembly, while Cloudflare Durable Objects and WebSockets coordinate real-time room state across browser clients.

## Current limit

The public evidence supports the architecture and live delivery. It does not establish traffic, latency, or general performance at scale.

Dicee was an experiment in making my own game, to see whether it would work and how. It does work, but I don’t run it as a production service.

## Technical shape

### Game engine

- Rust game logic compiled to WebAssembly.
- Browser delivery without a native app install.

### Real-time application

- SvelteKit frontend.
- Cloudflare Durable Objects and WebSockets for multiplayer coordination.
- Supabase for persistent data services.

## Interested in this work?

Happy to talk about this project or the research practice behind it.

Email me about this →

Visit live site ↗

Public source ↗
