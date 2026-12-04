# Website admin setup

The admin panel is available at `/admin`. It uses the Firebase project already configured by `src/firebase.js`.

## One-time Firebase setup

1. In Firebase Authentication, enable **Email/Password** and create the account you will use as the site administrator. The website does not offer public account creation.
2. Sign in at `/admin`. The access screen shows that account's Firebase user ID.
3. In Firestore, create `siteAdmins/{USER_ID}` and add the field `role` with the string value `admin`.
4. Merge the matches in `firestore.cms.rules` into the existing Firestore rules and publish them. Keep your current rules for bookings, slots, and any other app collections.
5. Publish `storage.rules` in Firebase Storage. If your Storage rules already protect other paths, merge the `site-content` match into those rules rather than replacing them.

Cloud Storage rules read the admin role from Firestore. When Firebase prompts you to enable the Cloud Storage to Firestore connection, approve it for this project.

After setup, sign in again at `/admin`. Choose a page from the left panel, open a section, edit its text, image URL, links, or list items, then select **Publish changes**. Image uploads are stored in the configured Firebase Storage bucket. The public page subscribes to its content document and updates when it is published.

## Pages and data in the editor

The editor starts with the website's current content as defaults. It covers site header and footer settings, the homepage sections, the six study destination datasets (including cards, universities, courses, and FAQs), course catalog, partner universities, blog listings and article copy, and the About, Contact, PTE, Terms, Privacy, and counselling pages.

Some long-form pages keep their existing layout until you enter a replacement body in their editor. Once a body is published for a blog article or policy page, the page renders that content with the editable title and image.
