# VibeClip AI MVP Analytics Plan

This prototype does not connect to a real analytics SDK yet. The front-end exposes a lightweight `trackEvent()` utility so future integration can replace console logging without changing page logic.

## Core Events

| Event | Trigger | Required Context |
| --- | --- | --- |
| `start_demo_clicked` | User clicks the primary CTA on Landing | `entry: landing` |
| `video_selected` | User starts analysis from a demo card | `videoId`, `videoType`, `creatorGoal` |
| `dashboard_viewed` | AI workflow completes and the workspace dashboard becomes visible | `videoId` |
| `highlight_clicked` | User selects a highlight card or timeline block | `videoId`, `momentId`, `momentType` |
| `search_submitted` | User submits a natural-language moment search | `videoId`, `query` |
| `creator_pack_generated` | User opens Clip Studio or changes platform output | `videoId`, `momentId`, `platform` |
| `caption_copied` | User copies generated caption content | `videoId`, `momentId`, `platform` |
| `mock_export_clicked` | User triggers any mock export action | `videoId`, `momentId`, `platform`, `exportType` |

## Funnel

`Landing -> Start Demo -> Video Selected -> Dashboard Viewed -> Highlight Clicked -> Creator Pack Generated -> Caption Copied / Mock Export`

## Future Integration Notes

- Replace `trackEvent()` with PostHog, Segment, Mixpanel, or a custom endpoint.
- Keep event names stable to preserve downstream dashboards.
- Do not infer timestamps in analytics. Always send actual `videoId` and `momentId`.

