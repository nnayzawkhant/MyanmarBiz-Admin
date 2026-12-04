# MyanmarBiz Platform Owner Admin

The Platform Owner administration web is a React/Vite SPA for global SaaS operations. It is separate from the Laravel API and does not include customer, shop-owner, mobile, or backend business workflows.

## Requirements

- Node.js 22.12+ (Vite 8)
- npm
- The MyanmarBiz Laravel API running separately

## Run locally

```powershell
npm install
Copy-Item .env.example .env
```

The app calls the API directly. Configure its base URL in `.env` and allow the
Vite development origin in the backend's `CORS_ALLOWED_ORIGINS`:

```dotenv
VITE_API_BASE_URL=https://myanmarbiz-back.wasmer.app/api/v1
VITE_APP_NAME=MyanmarBiz Admin
VITE_APP_ENV=development
```

Vite uses `http://localhost:5173` by default and may switch to
`http://localhost:5174` if that port is occupied; allow the origin actually
shown in the browser.

Then start the development server:

```powershell
npm run dev
```

Production builds use `.env.production` to call the deployed API directly. If
the admin app is hosted on another origin, allow that origin in the API's
`CORS_ALLOWED_ORIGINS` setting.

Production build and static type validation:

```powershell
npm run build
npm run lint
npm test
```

## Architecture

```text
src/
├── app/                 Redux store, typed hooks, router
├── api/                 Shared RTK Query base API and endpoint groups
├── components/          Reusable layout, table, form, and feedback UI
├── constants/           Navigation and shared constants
├── features/            Auth, permission, and UI state
├── layouts/             Auth and protected admin shells
├── pages/               Route-level Platform Owner pages
├── routes/              Protected and permission-aware route helpers
├── theme/               MUI palette, typography, tokens, component rules
├── types/               API, auth, and navigation types
└── utils/               Shared error and presentation utilities
```

### State and API

- Redux Toolkit holds small client state only: the current safe user profile, optional permission claims, and layout preferences.
- RTK Query owns server state, caching, loading/error states, and cache tags. Add future API modules with `baseApi.injectEndpoints`; do not mirror API responses into ordinary Redux slices.
- `fetchBaseQuery` reads `VITE_API_BASE_URL`, sends JSON-compatible requests and `Accept: application/json`, and attaches the in-memory Sanctum bearer token. Cookies/credentials are not sent.
- Authentication uses the real Laravel endpoints: `POST /auth/login`, `GET /auth/me`, and `POST /auth/logout`. After sign-in, the app verifies `/auth/me` and the protected `/platform/dashboard` endpoint before granting access. Backend authorization remains authoritative; a `403` redirects to the 403 route. A `401` clears the token, authentication state, and RTK Query cache.
- The login form sends the entered email in the backend's `login` request field. It does not contain default credentials or mock authentication.
- The current API's `/auth/me` response does not include the user's permission claims. The permission slice, route gate, and navigation filter are ready for a future permission payload; individual API endpoints must continue enforcing permissions server-side.

### Token handling

The Sanctum token is kept in a module-scoped memory vault, not localStorage, sessionStorage, Redux state, or browser cookies. This limits persistence and accidental exposure through Redux DevTools. A full page reload requires signing in again; the disabled Remember me control explains that persistence is unavailable with the current API contract. For persistent sessions, prefer a backend-supported Secure, HttpOnly, SameSite cookie/session architecture rather than persisting the bearer token in browser storage.

### Routing

All administration routes are protected. Unauthenticated users are sent to `/login`; users who fail the Platform Owner authorization check receive `/errors/403`; unknown routes render `/errors/404`. Admin routes include dashboard, shops and shop detail/create/edit routes, users, roles, subscriptions, domains, payments, reports, audit logs, and system settings.

### Theme and components

MUI is the centralized design system. Palette, typography, spacing, shape, border radius, shadows, buttons, fields, tables, cards, dialogs, and snackbar styles live under `src/theme`. Reusable page, DataGrid, pagination, form, loading, error, empty-state, snackbar, and confirmation components live under `src/components`.

The dashboard is backed by `GET /platform/dashboard` through RTK Query. The current backend response supplies shop, user, product, and order totals, today's order revenue, subscription counts, and pending-domain count. Monthly revenue history, shop-growth history, top shops, recent orders/shops/activity, and customer totals are rendered only if supplied by a future response; the current API does not include them, so the dashboard shows explicit empty states rather than fabricated values. No dashboard date filter is sent because the endpoint does not currently support one.

Platform shop management uses RTK Query endpoints under `features/shops` and the real `/platform/shops`, `/platform/users` APIs. Search, status, sorting, page, and page-size are URL-backed and server-driven. The current shop API sorts with `sort` (`created_at`, `-created_at`, `name`, `-name`, `status`, `-status`), rather than `sort_by`/`sort_direction`.

The backend currently soft-deactivates shops through `DELETE /platform/shops/{shop}`; there is no separate deactivate route. It exposes activate and suspend actions. Shop responses do not include owner ID/profile, primary domains, subscription summaries, statistics, or logo URLs, so those detail fields are shown as unavailable rather than fabricated. Create assigns an owner selected from paginated active platform users; shop code and slug are generated by the backend. The backend list search covers shop name, slug, code, and shop email, not owner names or domains. Subscription filters, date filters, and logo upload are not supported by these endpoints.

Platform user management uses `GET /platform/users` (server-side `search`, `status`, pagination), `GET /platform/users/{user}`, `PUT /platform/users/{user}/status`, `GET /platform/roles`, `POST /platform/users/{user}/roles`, and shop lookup through `GET /platform/shops`. The existing sidebar already permission-gates Users. Role assignment requires `platform.roles.manage`; status updates are authorized by the current backend using `platform.users.view`.

The current Laravel API does not expose user create/update/delete, password reset, assignment removal/replacement, user activity, or last-login endpoints. It supports additive role assignments only. User list sorting is fixed to newest ID first; role/shop/date filters are not accepted by the user-list endpoint. The detail endpoint omits owned shop associations and activity. The UI surfaces these limitations rather than simulating those workflows.

Platform Roles & Permissions uses the paginated `/platform/roles` and `/platform/permissions` resources, plus role create/update/delete endpoints. Permission groups are based on the backend `module` value; assignments are saved through `PUT /platform/roles/{role}` with `permission_ids`. `platform.roles.manage` is the backend permission for role and permission administration. The API does not support role search, filters, sorting, role status/system metadata, role-user lists, or user counts. The Platform Owner cannot be modified, and backend-protected role slugs cannot be deleted; UI protections mirror but do not replace backend authorization.

Role details are resolved by looking up roles across pages of the existing paginated endpoint because there is no dedicated detail route. Permission options are read across the paginated permission endpoint. Role list state supports page and page size only; no unsupported filters are sent.

Platform Domain Management uses `GET /platform/domains` with status, page, page-size, and the backend-supported `sort` values. Platform subdomains are provisioned through `POST /platform/shops/{shop}/domains/subdomain`; approval, rejection, activation, and suspension use the corresponding `/platform/domains/{domain}/{action}` endpoints. The existing permission name is `platform.domains.manage`.

The backend's platform domain resource includes domain type, primary flag, lifecycle status, verified/activated timestamps, and a shop summary. It has no platform domain detail route, so the detail page locates a domain across pages of the list endpoint. Custom-domain verification submissions and DNS records are available only in the shop-side API, not the Platform Owner API. SSL metadata, verification history, platform custom-domain creation, deletion, separate primary-domain changes, and edit endpoints are not available. The UI exposes supported workflows and does not synthesize missing DNS, SSL, or verification data.

Platform Payment Management uses `GET /platform/subscription-payments`, `POST /platform/subscription-payments/{payment}/verify`, and `POST /platform/subscription-payments/{payment}/fail`. The actual permission is `platform.subscriptions.manage` for all three operations. This is limited to shop subscription fees and does not use customer order/POS payment APIs. The backend supports status filtering (`pending`, `paid`, `failed`) and pagination; ordering is fixed newest-first.

Verification accepts an optional `reference` (maximum 150 characters). The backend transactionally marks the payment paid, activates and dates its subscription, and records an audit event. Marking failed changes the payment to failed and the subscription to past due, also in a transaction. Only pending payments may be reviewed; backend validation is authoritative. Both actions invalidate payment and subscription RTK Query tags.

The platform payment API has no dedicated detail route, so a detail lookup scans paginated results, which may be slow for older records in a large dataset. It provides no search, other payment filters, server sorting controls, summary aggregates, proof fields or authorized proof endpoint, reviewer information, payment history, refund workflow, or export. The UI omits summary metrics and reports these missing contracts instead of inventing data. The generic `/payments` and `/shop/payments` routes are shop/customer-order payment APIs and are deliberately not used here.

Platform Reports & Analytics reads `GET /platform/reports/overview?from=YYYY-MM-DD&to=YYYY-MM-DD` and reuses `GET /platform/dashboard` for current shop and subscription counts. The existing permission is `platform.dashboard.view`; there are no separate report permissions in the backend. Date filters are URL-backed and submit date-only `from`/`to` values, leaving timezone interpretation to Laravel.

The report overview includes shop registrations and user registrations for the requested period, plus current dashboard shop counts and subscription status distribution. The endpoint also returns shop order counts and `gross_sales`; these are deliberately not presented as Platform subscription revenue. The backend has no separate subscription revenue, platform payment analytics, historical daily/monthly shop or subscription series, shop ranking, plan performance, renewal/churn, report-specific exports, or date-filtered status snapshots. Reports pages label those data sets unavailable rather than deriving them from shop/POS/order endpoints or incomplete lists. Existing `/shop/reports` endpoints and exports are shop-scoped and are not called by this Platform Owner module.

Platform Audit Logs uses `GET /platform/audit-logs`, protected by the backend’s Platform Owner check and `platform.audit-logs.view`. The endpoint is read-only, paginated, and ordered newest ID first. It supports `action`, `module`, `user_id`, `from`, and `to`; these filters and pagination are URL-backed. The response includes actor ID/name/email, optional shop ID/name, action, module, entity type/ID, old/new JSON values, IP address, user agent, and timestamp. Detail uses the full record returned in the list; there is no per-record endpoint.

The audit API does not provide free-text search, actor lookup, IP/resource/result filters, dynamic filter metadata, result or description fields, related-event timeline, sorting options, or export. Those controls are omitted or explicitly described as unavailable. Before/after display masks common sensitive key names (password, token, secret, credential, cookie, API key, authorization, private key, and session) recursively and renders all values as text, never HTML. This is defense-in-depth only; the backend should omit secrets and enforce audit-log retention and redaction.

Other module pages remain intentionally empty integration surfaces: there is no mock business data. Shop Management, the supported Platform User, Role, Domain, subscription-payment, platform-report, and platform-audit workflows are implemented as described above.

## Integrating the next module

1. Add feature-specific endpoints with `baseApi.injectEndpoints` and tag-based cache invalidation.
2. Define typed request/response envelopes from the Laravel API resources. Keep server state in RTK Query.
3. Implement route-level pages using shared DataGrid, forms, validation, status, and confirmation components.
4. Map API validation errors to React Hook Form and handle `401`, `403`, `404`, `409`, and `422` explicitly.
5. Do not treat client route parameters as trusted; the backend remains the authorization boundary.
