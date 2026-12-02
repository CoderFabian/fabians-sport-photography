# Fabian’s Sport Photography

Portfolio website with a private photo manager at `/admin`. Photos uploaded through the manager are stored in Netlify Blobs and added to the portfolio gallery.

## Publish on Netlify

1. Push this repository to GitHub and import `CoderFabian/fabians-sport-photography` in Netlify.
2. Leave the build command empty and set the publish directory to `.`. `netlify.toml` configures the functions and `/admin` route.
3. In the Netlify project, enable Identity and set registration to **Invite only**.
4. Invite your own email in Identity. Open that user’s settings and set the application role to `admin`. Accept the invitation and sign in at `/admin`.
5. Keep Identity invitations restricted to people you trust. Upload and delete endpoints verify the signed-in user and the `admin` role on the server.

The manager optimizes selected photos in the browser to JPEG (maximum 2400 pixels on the long edge) and accepts uploads up to 5 MB each. Netlify Blobs keeps uploaded photos across site deploys. Existing photos remain in the repository and continue to appear in the gallery.

For local development, install dependencies and run `npm run dev`. Identity and persistent Netlify Blobs require the linked Netlify project; local previews should not be used to configure production admin access.
