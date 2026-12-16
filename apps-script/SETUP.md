# Setting up the application form backend

This covers the Google Sheet and Apps Script that collects submissions from
`/apply`, plus a test checklist to run after you deploy.

## 1. Create the Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new,
   blank spreadsheet.
2. Name it something you'll recognize, e.g. "Stix and Codes - Applications".
3. You don't need to create any tabs or headers yourself. The script
   creates the "All Applications" tab and the two role tabs, with headers,
   the first time an application comes in.

## 2. Paste the script

1. In the Sheet, go to **Extensions > Apps Script**.
2. Delete whatever is in the default `Code.gs` file.
3. Open `apps-script/Code.gs` from the website project and paste its full
   contents in.
4. Check the top of the file: `NOTIFY_EMAIL` is set to
   `stixandcodesacademy@gmail.com`. Change it if you want notifications to
   go somewhere else.
5. Click the save icon (or Ctrl/Cmd+S).

## 3. Deploy it as a web app

1. Click **Deploy > New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**.
5. The first time, Google will ask you to authorize the script. Click
   through the consent screens (choose your account, click "Advanced" then
   "Go to (project name)" if you see an "unverified app" warning, since this
   is your own script).
6. Copy the **Web app URL** it gives you. It looks like:
   `https://script.google.com/macros/s/AKfycb.../exec`

## 4. Put the URL into the website

1. Open `js/apply.js` in the website project.
2. Near the top, find this line:
   ```js
   var WEBAPP_URL = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
3. Replace the placeholder with the URL you copied, keeping the quotes:
   ```js
   var WEBAPP_URL = 'https://script.google.com/macros/s/AKfycb.../exec';
   ```
4. Save, commit, and deploy the website as usual.

## 5. Redeploying after you change the script

Every time you edit `Code.gs` in the Apps Script editor, you must publish a
**new version** for the change to actually take effect on the live URL.
Editing and saving alone is not enough.

1. Click **Deploy > Manage deployments**.
2. Click the pencil (edit) icon on the existing deployment.
3. Under **Version**, choose **New version**.
4. Click **Deploy**.

The web app URL stays the same, so you don't need to touch `js/apply.js`
again, just redeploy a new version in Apps Script.

## 6. Closing a role or adding a new one

Open `js/roles.js` on the website. Each role is one object in the `ROLES`
array near the top:

- To close a role early, set `open: false`, or change `closesOn` to a date
  in the past.
- To add a new role, copy an existing role object and fill in its details.
- To change the closing date, edit `closesOn`. It must stay in the format
  `YYYY-MM-DDTHH:MM:SS+01:00` (the `+01:00` is West Africa Time).

Then open `apps-script/Code.gs` and update the matching entry in `ROLES`
there by hand (same `open` and `closesOn` values), so Apps Script enforces
the same deadline even if someone has an old copy of the page open. Redeploy
a new version of the script after editing it (step 5 above).

---

# Test checklist

Run these after every deploy, and after any change to `Code.gs` or
`js/roles.js`.

### 1. Submit a real test application: Game Development Tutor

- Go to `/apply?role=game-dev`.
- Check the job description shows the right title, facts, and sections.
- Fill in every field, including the role-specific questions (tick at
  least one tool, including "Other" to check the extra text box appears).
- Submit. You should see the "Application received" message naming the
  role.
- Check your Sheet: a new row in "All Applications" and a new row in
  "Game Dev Tutor", both with your test data.
- Check you received a notification email, and the test email address
  received a confirmation email.

### 2. Submit a real test application: Web and App Development Tutor

- Same as above, but at `/apply?role=web-app-dev`.
- Leave "Other tools or frameworks" and "Have you built a web or mobile
  app?" blank, since they're optional, and confirm the submission still
  goes through.
- Confirm a row appears in "All Applications" and in "Web App Dev Tutor".

### 3. Visit `/apply` with no role in the URL

- Go to `/apply` directly (no `?role=`).
- The Role dropdown should start empty.
- No job description or form should show.
- Choosing a role from the dropdown should reveal the matching job
  description and form.

### 4. Set the deadline to the past and confirm it closes

- In `js/roles.js`, temporarily change one role's `closesOn` to a date in
  the past (e.g. `2020-01-01T00:00:00+01:00`). Do the same in
  `apps-script/Code.gs` and redeploy a new version.
- Visit `/careers`. That role's Apply button should now read
  "Applications closed" and not be clickable.
- Visit `/apply?role=<that role>` directly. It should show the "This role
  is closed" message, and that role should not appear in the dropdown.
- As an extra check, try sending a POST request to the Apps Script URL
  directly with that role's ID and valid data (e.g. with a tool like
  Postman, or a quick `fetch` from the browser console). It should come
  back with `{"ok": false, ...}`.
- Afterwards, change `closesOn` back to 7 January 2027 in both files and
  redeploy the script again.

### 5. Honeypot test

- Visit `/apply?role=game-dev`.
- Open your browser's dev tools and find the hidden input named `website`
  (inside the form, visually off-screen).
- Set its value to anything, e.g. `test`, then fill in and submit the rest
  of the form normally.
- The page should still show a normal-looking success message (so a bot
  doesn't learn it was caught).
- Check the Sheet: no new row should have been added for this submission,
  and no emails should have been sent.
