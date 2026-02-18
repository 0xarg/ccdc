# CMS/API Integration Guide (Backend Handoff)

## Objective
Move frontend content from local mock data (`data/*`) to CMS/API with minimum frontend changes.

The project is already prepared for this:
- All content imports are centralized behind `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/lib/cms/content.ts`
- Backend integration should mainly update that file
- UI components/pages should remain unchanged

---

## Current Architecture

### Single integration point
- File: `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/lib/cms/content.ts`
- Today it re-exports mock data from `data/*`
- Tomorrow it should fetch from backend CMS/API and normalize response

### Why this helps
- No need to edit each page/component
- Backend can evolve independently
- Fallback to mock data is easy during rollout

---

## Step-by-Step Backend Integration

## 1. Decide API base and auth
Set these env variables:
- `CMS_API_BASE_URL` (server-side base URL)
- `CMS_API_TOKEN` (server-side secret token)
- `NEXT_PUBLIC_CMS_SOURCE=api` (switch selector if needed)

Notes:
- Keep secrets server-only (do not expose `CMS_API_TOKEN` to client)
- Use HTTPS in non-local environments

## 2. Build CMS fetch helpers in `lib/cms/content.ts`
Add:
- `async cmsFetch<T>(path: string): Promise<T>`
- request timeout + retry
- strict runtime validation/normalization
- fallback-to-mock behavior for partial outages

Recommended pattern:
- `try API -> normalize -> return`
- `catch -> log -> return mock`

## 3. Replace static exports with async getters
Keep existing names where possible, but move data loading to functions:
- `getPrograms()`
- `getCalendarEvents()`
- `getHowToApplyTabs()`
- `getPoliciesTabs()`
- etc.

Then gradually migrate page-level usage to these getters (server components first).

## 4. Keep response shapes identical to current frontend contracts
Backend should match fields used today. Source-of-truth contracts are:
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/program.ts`
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/calendarEvents.ts`
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/howToApplyContent.ts`
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/financialAidContent.ts`
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/fafsaFaqContent.ts`
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/policiesContent.ts`
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/globalEducationPrograms.ts`
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/mou-images.ts`
- `/Users/anurag/projects/freelance/ColombiaCollege/ccdc/data/homeContent.ts`

## 5. Implement endpoints (minimum set)
You can do one aggregated endpoint or multiple domain endpoints.

Recommended domain endpoints:
- `GET /cms/programs`
- `GET /cms/faculty`
- `GET /cms/calendar-events`
- `GET /cms/filter-categories`
- `GET /cms/admissions/how-to-apply`
- `GET /cms/admissions/financial-aid`
- `GET /cms/admissions/fafsa-faq`
- `GET /cms/student-services/policies`
- `GET /cms/global-programs`
- `GET /cms/mou-partners`
- `GET /cms/home-content` (quick links/news section labels/popular config)

## 6. Normalize backend fields to frontend fields
If CMS naming differs, map in `lib/cms/content.ts`.

Example mappings:
- `career_paths` -> `careerPaths`
- `start_dates` -> `startDates`
- `online_learning_mode` -> `onlineLearning`
- `event_end_date` -> `endDate`

Do not push snake_case directly into UI code.

## 7. Keep derived helpers working
These helpers depend on calendar structure and must continue to work:
- `getQuickInfoImportantDates`
- `getHomeNewsEvents`

If backend categories differ, normalize to existing union:
- `"news-events" | "registration-start" | "registration-deadline" | "financial-aid-deadline" | "tuition-deadline" | "graduation" | "college-breaks" | "federal-holidays" | "programs"`

## 8. Caching strategy
For stable content:
- use Next.js server caching (`revalidate`)
- Suggested:
  - programs/faculty: 1h
  - policies/admissions content: 6h
  - calendar: 5–15 min

During authoring:
- provide a cache-bypass flag or preview mode

## 9. Error handling
Minimum requirements:
- timeout each request
- log endpoint + status + correlation id
- return mock fallback for non-critical failures
- avoid throwing uncaught errors to pages

## 10. Rollout plan
1. Add API + mapping in `lib/cms/content.ts`
2. Keep fallback to mock on
3. Test all key routes
4. Turn off fallback for one domain at a time
5. Monitor logs and response latency

---

## SEO/CMS Notes
Metadata and sitemap are already configured. If CMS will own SEO fields later, add these optional fields in backend payloads:
- `seoTitle`
- `seoDescription`
- `canonical`
- `ogImage`
- `noindex`

Then map these in route metadata generators/layouts.

---

## Validation Checklist (must pass before go-live)
- Homepage renders with API content (QuickInfo, News, Popular Programs)
- Program finder filters still work
- Program detail pages resolve by `id`
- Calendar renders and filters by category/date
- Admissions/Policies/Global pages render full rich sections
- `pnpm -s exec tsc --noEmit --pretty false` passes
- No runtime 500s when any single CMS endpoint is down (fallback works)

---

## Optional: Suggested backend payload standards
- Return ISO dates (`YYYY-MM-DD`) for date-only fields
- Return absolute or consistently relative URLs for media
- Include stable IDs on all entities
- Keep arrays ordered where order matters (tabs, sections, cards)

---

## Final Integration Rule
If content needs to change source, **change `lib/cms/content.ts` first**, not UI components.
This keeps frontend stable and reduces regression risk.
