# ROHON3 Final Bundle

Includes the ROHON3 hacker portfolio and GitHub showcase, plus the secure-admin overlay and optional Supabase page-view analytics.

## Deploy
Upload the contents of this folder to the root of your existing GitHub repository. Keep the `assets/` folder and all files together.

## Enable secure admin + analytics
1. Create a Supabase project.
2. Run `supabase-setup.sql` in the Supabase SQL editor.
3. In Supabase Authentication, create your own admin user and disable public sign-ups.
4. Put your Supabase Project URL and anon/public key in **both** `admin-secure.js` and `analytics.js`, replacing the `PASTE_...` placeholders.
5. Never put a Supabase service-role key in browser files.
6. Visit `/admin.html` after deployment and sign in with the admin user.

The admin page is included but will not authenticate or show analytics until configured. The public page-view tracker records page views, not verified unique visitors. Restrict the SQL SELECT policy to your own admin user UUID before adding any other authenticated users.

## Termux deployment
Extract the ZIP, then copy the folder contents into your cloned repository. Review with `git status` and `git diff` before committing. Example:

```sh
cd ~/rohon3
cp -a ~/storage/downloads/ROHON3-FINAL/. .
git status
git add -A
git diff --cached --check
git commit -m "Publish final ROHON3 portfolio bundle"
git push origin main
```

If the ZIP extracts into a folder, adjust the `cp` source path to that folder.
