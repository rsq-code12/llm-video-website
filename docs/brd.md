# ReelPilot — AI Video Ads Platform BRD

## Overview
ReelPilot is an AI-powered platform that turns any product page or static asset into ready-to-run video ads. It supports marketers, agencies, and e‑commerce teams with rapid creation, structured testing, and data‑driven optimization. A public web app and a simple API serve both self‑service users and integrations.

## Goals
1. Convert visitors into trial users with an actionable demo on the homepage.
2. Enable fast ad creation (UGC‑style, product reels, avatar/voiceover) from a pasted URL.
3. Provide variant generation and creative testing workflows.
4. Offer an API for programmatic video generation.
5. Communicate trust, compliance, and scalability without overclaiming.

## Success Metrics
- Time to first video: < 2 minutes from landing.
- Trial → paid conversion rate uplift vs. baseline.
- Average number of variants generated per project.
- API adoption: number of tokens/requests per month.

## Target Users
- Performance marketers testing many creatives weekly.
- E‑commerce teams producing product reels at scale.
- Agencies streamlining production for multiple brands.
- Developers integrating video generation via API.

## Key Features (MVP)
1. URL → Video Ads: Paste a product page URL to auto‑create 5–10 video variants.
2. AI Models: UGC‑style presenter, avatar voiceover, and product shot generator.
3. Variant Controls: Hook, selling point, CTA, format, tone, aspect ratio.
4. Creative Tests: Organize variants; mark favorites; export files and metadata.
5. API: Token‑based REST endpoints for job submission and asset retrieval.
6. Asset Library: Smart storage with tagging and search.

## Non‑Functional Requirements
- Performance: Initial page load < 2s on 4G; interactive demo under 100ms UI latency.
- Accessibility: WCAG AA color contrast; keyboard navigation; alt text.
- Security: HTTPS only; secure API keys; no PII stored without consent.
- Internationalization: Copy structured for future localization.

## Constraints
- No claims of specific ROI or ratings; focus on capability and workflow.
- Use a lightweight static frontend to ship quickly; backend/API owned by the user.

## Out of Scope (MVP)
- Billing and subscription logic beyond pricing display.
- Full analytics dashboards; link to external BI for now.

## Risks
- Over‑promising performance; mitigate with clear messaging.
- Complex model selection UX; defaults and presets reduce friction.

## Information Architecture
- Home (demo, features, models, API, pricing, testimonials)
- Docs (API overview, auth, endpoints, examples)
- Login/Sign up (external or future implementation)
- Terms, Privacy, Compliance (static pages)

## Copy Principles
- Action‑first, benefit‑led, concise.
- Avoid superlatives; emphasize speed, control, and testing discipline.

## Roadmap (next)
- Add project management and team collaboration.
- Expand avatars and voices; support >30 languages.
- Introduce guided experiment templates and success tracking.
