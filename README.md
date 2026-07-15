# Erdit Analytics — Five-Year Business Outlook

An internal prototype that turns a concise set of recurring-revenue, customer, service, and profitability inputs into Conservative, Expected, and Upside five-year scenarios.

The application is a local demonstration. It does not transmit or persist questionnaire or contact data, and its email-delivery experience is simulated.

## Requirements

- Node.js 20 or newer
- npm

## Install and run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

```bash
npm run dev    # Start the local development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm run start  # Serve the production build
```

## Public and private branding

Erdit Analytics is the default public theme and requires no private configuration.

Optional private branding can be supplied locally:

1. Copy `src/config/private/privateBrand.example.ts` to `src/config/private/privateBrand.local.ts`.
2. Copy `src/config/private/privateTheme.example.css` to `src/config/private/privateTheme.local.css`.
3. Populate the local files with the approved private brand and theme values.
4. Add `PRIVATE_BRAND_ENABLED=true` to `.env.local`.
5. Run `npm run dev` or `npm run build`; the Next.js build-time alias selects the local files automatically.

Files ending in `.local.*`, private assets, and `.env.local` must never be committed. Browser-rendered branding is inherently visible to users and should not be treated as a secret.

Vercel production builds use only committed public configuration unless private override files are deliberately and securely provided in that environment.

## Commercial access mode

The results access model is selected in `src/config/commercialAccess.ts`:

```ts
export const FORECAST_ACCESS_MODE = "email-gated";
```

Supported values are:

- `"email-gated"` — shows a limited preview before valid local contact-form completion.
- `"full-results-first"` — shows the complete forecast immediately and keeps contact capture optional.

There is no development mode switcher. Change this one typed configuration value to compare the two flows.

## Forecast model

All assumptions are illustrative prototype assumptions, stored in `src/config/forecastAssumptions.ts`. Calculations are separated from presentation under `src/lib/forecast/`.

The output is intended to support an initial commercial conversation. It is not a detailed financial forecast, valuation, transaction recommendation, investment advice, tax advice, or assurance engagement.

## Data and email behavior

- Questionnaire state exists only in browser memory.
- No database, local storage, CRM, spreadsheet, or external API is used.
- Contact capture performs local validation only.
- No email or PDF is generated.
- Refreshing the page clears entered data.

## Deploying to Vercel

1. Create or sign in to a Vercel account.
2. Select **Add New Project**.
3. Import the GitHub repository.
4. Select the repository root as the root directory (the directory containing `package.json`).
5. Confirm that Vercel detects the **Next.js** framework.
6. Add only required public-safe environment variables. The current public prototype requires none; leave `PRIVATE_BRAND_ENABLED` unset so the committed Erdit Analytics configuration is used.
7. Select **Deploy**.
8. Verify the generated URL, including the questionnaire, charts, configured commercial access flow, and responsive layout.
9. Push future updates to GitHub to redeploy automatically.

## Current limitations

- No persistent storage or user accounts
- No real email delivery
- No PDF export
- No CRM or spreadsheet integration
- No external market data or approved industry benchmarks
- Simplified EBITDA-to-cash conversion rather than a detailed cash-flow model
- Client-side gating is demonstrative, not a production security control
