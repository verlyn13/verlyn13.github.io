---
id: page_dicee
type: page
source_file: projects/dicee.html
source_selector: main
route: /projects/dicee.html
content_hash: 7ad6383e8783a7df3eed0e57327842f07db0673fdadf145068f2c386f7fd6f79
html_hash: 4815324aa1690276e973cd8f29bb85a45c98561dd143a86fd83741882d090c61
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

Both the [live deployment](https://dicee.games/) and the [public source](https://github.com/jefahnierocks/dicee) are available for review.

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
