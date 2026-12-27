# ADR-0012: Write the Work page by hand

- Date: 2026-12-27
- Status: Proposed

## Why

The project feed kept descriptions on the site after they were out of date.
A scheduled job also opened 49 pull requests for snapshots I never published.

## Decision

I choose which projects to show and write the list in `projects/index.html`.
I keep the featured projects in the same order as the home page. Each other
project gets one sentence and a working public link.

## What changes

The site stops publishing `/data/projects.json`. The Work page stays at
`/projects/`. The build still makes `/projects/index.md` from the HTML.
I update the project descriptions when the work changes.

This replaces ADR-0009 and the parts of ADRs 0008, 0010 and 0011 that relied
on the feed. It leaves the inventory repository and its schedule alone.
