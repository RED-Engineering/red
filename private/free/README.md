# Free CAD download

The RED Punch & Die Rack ZIP contains the STEP assembly and GLB model. Place the studio archive at `private/free/press-brake-tool-rack/package.zip` before building. The archive is intentionally excluded from Git and public assets. Copy it into a fresh deployment checkout before uploading to Vercel. Next.js bundles it with both the claim and download functions.

Email claims use the configured database when `DATABASE_URL` is set. Otherwise the studio receives the address and product name through `RESEND_API_KEY` and `INTAKE_INBOX`. An accepted claim unlocks the download in the same browser for six hours. Set `FREE_DOWNLOAD_SECRET` to sign these claims independently of the mail or database credentials.
