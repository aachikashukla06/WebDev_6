# Cravings

## Local development

Use Node.js 24. From `Projects/Cravings/client`, install both packages with
`npm ci` and `npm --prefix ../server ci`. Create an untracked `.env` in the
server directory using `../server/.env.example` as the list of variable names.
Use your existing development services; startup does not seed the database.

From the client directory, run these commands in separate terminals:

```sh
npm --prefix ../server run dev
npm run dev
```

Open the Vite URL. Vite proxies `/api` to Express on port 5000. To use a
different API port, set the same `PORT` in both command environments.
Standalone Express also supports `npm --prefix ../server start` and keeps its
original unprefixed routes.

## Netlify deployment

The site's base and package directory are `Projects/Cravings/client`. The
configured build installs the sibling Express package and publishes the Vite
output from `dist`. Netlify Server runs the same Express app under `/api` on
the site's origin. The React routes have separate rewrites so that refreshing
a dashboard or restaurant page does not intercept API requests.

Set the following server-only variables for the Functions scope in production:

- Database and authentication: `MONGO_DB_URI`, `JWT_SECRET`
- Image uploads: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- Password recovery: `GMAIL_USERNAME`, `GMAIL_PASSCODE`
- Online payments: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`

MongoDB must accept connections from the deployed runtime. Use separate
non-production credentials if a Deploy Preview needs the backend. Netlify
provides the server port; no frontend API URL or frontend secret is needed.
