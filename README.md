# MTM6404 Contact Book

A simple Vite + React contact book using React Router and Firebase Firestore.
React and Vite version ranges from the starter are preserved.

## Run locally

1. Run `npm install` (use `npm.cmd install` if PowerShell blocks npm.ps1).
2. The provided Firebase project is configured in `src/db.js`.
3. The app uses the project's existing `contacts` Firestore collection.
4. Ensure your Firestore rules allow the reads and writes required for this assignment. This project does not change rules or use authentication.
5. Run `npm run dev` and open the local URL printed by Vite.
6. Run `npm run build` to create the production build in `dist`.

The app reads and writes directly to Firestore. It does not use fake contacts or localStorage.

## Data and routes

The `contacts` Firestore collection stores `firstName`, `lastName`, and `email` as strings. Firestore generates document IDs when adding contacts.

- `/`: load contacts, sort by last name (first name breaks ties), and search names without case sensitivity.
- `/contacts/new`: create a contact, then open its details.
- `/contacts/:id`: display contact details, edit link, and delete button with confirmation.
- `/contacts/:id/edit`: load and update a contact, then return to its details.

Forms require all fields and use browser email validation. Leading and trailing spaces are removed before saving. Loading, empty, missing-contact, and database-error states are included.

## Manual verification after Firebase setup

1. Add two contacts with last names in reverse alphabetical order. Check that each save opens the newly created contact's details.
2. Return to the list and verify last-name sorting. Search with uppercase and lowercase first/last names, then a name that does not exist. Clear the search.
3. Click a name and verify first name, last name, and email.
4. Edit all fields, save, and verify the updated details. Return to the list to check the new sort order. Refresh to confirm persistence.
5. Check required fields, whitespace-only names, invalid email, and Cancel on both forms.
6. Cancel a deletion and verify the contact remains; then confirm deletion and verify return to the list. Refresh to confirm deletion in Firestore.
7. Visit a missing contact ID and its edit route. Check the missing-contact message.
8. Check navigation with browser Back/Forward and at mobile widths. Verify route navigation does not reload the document.
9. Check database errors using an offline connection or a database that denies access; forms should show an error without navigating away.

For production hosting, configure the host to serve `index.html` for client routes.

## Verification in this workspace

- Production build passed with Firebase 10.14.1 and React Router 6.
- Vite development server started successfully; HTML and source module requests were checked.
- Live Firestore CRUD passed using the configured Firebase SDK: read the three existing contacts, created and read a temporary contact, updated and verified all three fields, then deleted it and verified deletion. The three original contacts were preserved.
- Browser interaction testing remains a separate manual check using the checklist above.
- npm reported 16 dependency vulnerabilities (11 moderate, 5 high). Automatic breaking dependency upgrades were not applied, preserving the starter React and Vite version ranges.
