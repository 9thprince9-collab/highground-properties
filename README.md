# HighGroundProperties | Santa Maria, Laguna

**GitHub-ready extraction · 29 December 2026**

Recovered from the complete ZIP embedded in `HighGroundProperties-Final.pdf`. All 36 website source and asset files are unchanged from that attachment. The contents of its `dist/` folder are now at the repository root, so `index.html` can be served directly. Added `.nojekyll`, `.gitignore`, and an optional GitHub Pages workflow; updated this guide for the root layout. No build tools, package installation, API keys, or server are needed.

This is the PDF’s **Santa Maria, Laguna** version, with rates of **₱3,000 / ₱3,200 / ₱3,500 / ₱3,500 per sqm**. Contact, Jotform, WhatsApp, Calendly and precise map links remain blank as supplied. Sample photos remain labeled as illustrative.

## Start here

1. Extract the ZIP. Keep `index.html`, the code files, and the asset folders together. Upload the extracted contents, not the enclosing ZIP or a folder above `index.html`.
2. Open `index.html` in your desktop browser. No terminal or installation is required. Use **Replay intro** in the footer to see the opening again. The replay waits for the arrow or the skip button.
3. Open `config.js` in a plain text editor. On Windows you can right-click and choose **Open with → Notepad**. On a Mac use a code editor or plain text mode.
4. Replace the values between the quotation marks. Keep the commas and quotes in place. Prices are numbers without commas or currency symbols.
5. Save the file, then refresh the browser. If an edit goes wrong you can recover the original file from this ZIP.

**This version does not receive leads yet.** Without a Jotform URL it prepares a draft for visitors to copy. It never pretends that the team has received a message. The built-in chatbot offers preset answers, property comparisons and links. It does not send messages to a human or use an AI service.

## Connect your Jotform

1. Create a form in Jotform with name, phone or email, preferred contact method and your privacy notice or consent text. Add optional fields for preferred date and questions.
2. Copy the form’s public HTTPS link. Use the link people open to fill out the form. Do not paste an editor URL, HTML snippet, password or private key.
3. In `config.js`, find `jotform: ""`. Put the public URL between the quotes. For example, the line might look like `jotform: "https://form.jotform.com/123456789012345",` using **your own form number**.
4. The site now shows **Continue to Inquiry Form**. Visitors choose preferences before loading the embedded form. Only the actual Jotform submission sends a lead. A separate link opens the form in a new tab if embedding fails.
5. To pass the preferences into Jotform, match the values in `fields` to your Jotform field **Unique Names**. Plain short-text fields work well. If you use dropdowns, the option wording needs to match the site.

| Jotform unique name | Example value |
| --- | --- |
| lotType | Prime Inner Lot |
| lotArea | 100 |
| estimatedPrice | 320000 |
| inquiryType | Property details, Reservation or Site visit |

With `forwardUTM` enabled, the form also receives any `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `utm_term` values from the current page link. Add matching hidden fields if you want to record them. Avoid putting personal details in campaign links. [Jotform prefill guide](https://www.jotform.com/help/71-prepopulating-fields-to-your-jotform-via-url-parameters/)

After choosing your live domain, you may configure Jotform to redirect successful submissions to `https://YOUR-DOMAIN/thank-you.html`. Prefer a top-level redirect if you use this option. Test the behavior in the embedded form and the direct link. Jotform’s own confirmation also works. Leave all success handling to Jotform.

## Make it yours

| Change | Where to edit |
| --- | --- |
| Logo | Add a transparent PNG or SVG to `images/`, then update `logo` in `config.js`. The current blue logo is in `images/logo.png`. The original SVG placeholder is unused. Change the favicon link in each HTML file if you use a different filename. |
| Phone and email | Fill in `phone` with a country code and `email` with a working address. |
| Facebook | Add the public page link to `facebook`. |
| WhatsApp | Put the confirmed number in `whatsapp` with its country code. Leave it blank to show “Coming soon”. The phone and WhatsApp numbers are independent. |
| Calendly | Set `calendly` to the full HTTPS link to your Calendly event. A blank entry leaves the placeholder in place. The site visit option still prepares an inquiry. |
| Reservations | The calculator fills in the type of lot and its area on the reservation inquiry. This does not place a hold or collect a payment. Set `answers.reservation` to your verified fee information. |
| Office and hours | Fill in `office` and `hours` or leave them empty. |
| Lot prices and descriptions | Edit the four entries in `lots`. Keep the regular inner lot first. Rates update the headline, cards, calculator, FAQ and chat. |
| Opening | `showIntro` controls the first visit. An optional `introSound` file adds a muted audio toggle. The arrow, skip control and automatic transition all enter the page. Direct section links and reduced-motion settings skip the automatic intro. |
| Landscape slides | Change `panoramas`. Use a wide first image with space on the left for the headline. |
| Photography | Update each lot’s `image`, `gallery` entries, `videoPoster`, and the two static photos in sections 06 and 09 of `index.html`. Replace the files or change the paths. Keep them relative, for example `images/lot-one.jpg`. Review captions and alternative text. |
| Drone tour | Put an MP4 in `videos/` and set `droneVideo` to `"videos/drone.mp4"` or paste a public YouTube video URL. The 21-second silent slideshow is a placeholder. The site switches labels and player automatically. |
| Disclosures | Keep `samplePhotos: true` while illustrative images are in use. Only turn this off after replacing all sample media. Check `terms.html` too. |
| Map | Set `directions` to the verified public map link. For an embedded map use only the HTTPS URL inside the embed code’s `src` attribute in `mapEmbed`. The default town search does not identify the lot. |
| FAQ | Put confirmed wording about payment terms, utilities, title, areas and fees in `answers`. Blank entries display guidance without factual promises. |
| Social sharing | Add the final absolute website and approved preview picture URLs as `og:url` and `og:image` in the head of `index.html`. |
| Tracking | The Meta Pixel and Google Analytics fields are placeholders only. No tracking scripts load. Adding an ID alone does not turn tracking on. |

If you replace the bundled images, you can remove unused sample files once you have checked every image and video link. The supplied images include stock photographs and an AI-generated cover illustration. See `CREDITS.md` for photo credits and the fonts folder for licenses.

## Put the code on GitHub

1. Create a repository named `highground-properties` at [github.com/new](https://github.com/new).
2. Choose **Add file → Upload files** (or **uploading an existing file** on an empty repository).
3. Upload the ZIP’s extracted contents. At the repository’s top level, you should see `index.html`, `config.js`, `style.css`, the other HTML/CSS/JS files, `images/`, `fonts/`, `videos/`, and this README. Do not upload the ZIP itself or place the site inside another folder.
4. Commit the files to `main`. To update contacts and prices later, open `config.js`, use the pencil icon, edit, and commit.
5. Hidden files and folders include `.nojekyll`, `.gitignore`, and `.github/workflows/pages.yml`. Enable hidden-file display when uploading, or use Git to include them. The production site files work without the optional workflow.

The website works from a domain root and from a repository subpath such as `https://USERNAME.github.io/highground-properties/`. All local assets use relative paths. Repository visibility and website visibility are separate.

[GitHub upload instructions](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

## Optional GitHub Pages setup

An optional **manual** Pages workflow is included. It does not publish on every push. GitHub restricts Pages use for running an online business or primarily facilitating commercial transactions; use a suitable production host for the live property sales website. See [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). The production hosting route below keeps your source on GitHub.

Where Pages hosting is appropriate:

1. Include `.github/workflows/pages.yml` in the repository. On GitHub Free, use a public repository; private Pages hosting requires an eligible paid plan.
2. In **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. Go to **Actions → Deploy static website to GitHub Pages → Run workflow**. Select `main` and run it.
4. Open the site URL in the completed deployment. Repeat **Run workflow** after a later update. If an initial run fails because Pages was not enabled, enable it and rerun the workflow.

Alternatively, without using the included workflow, choose **Deploy from a branch → main → / (root) → Save** under Pages settings. That method publishes subsequent commits automatically. Keep `.nojekyll` at the root.

[Custom workflow setup](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Publishing source setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Publish when ready

Use GitHub for your source. [GitHub Pages has restrictions on business hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). For a commercial advertising page, one option is to connect the repository to Cloudflare Pages. This step publishes the site publicly. Finish your launch checklist first.

1. In the [Cloudflare dashboard](https://dash.cloudflare.com/) go to **Workers & Pages → Create application → Continue to Pages → Import an existing Git repository**.
2. Connect GitHub, allow access to the project repository, select it and begin setup.
3. Select branch `main`, framework **None**, build command `exit 0`, and build output directory `.` (a single dot, the repository root). Keep the repository root unchanged. There are no dependencies to install.
4. Select **Save and Deploy** when ready. Visit the resulting Pages URL. Recheck every contact method and send a test lead through the real form.
5. Future commits to the connected branch update the hosted site. A private GitHub repository does not make a public website private.

[Static HTML setup](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [GitHub integration](https://developers.cloudflare.com/pages/get-started/git-integration/) · [File size limits](https://developers.cloudflare.com/pages/platform/limits/)

## Before running ads

- Replace the sample imagery, map and contact placeholders. Confirm that the logo is current. Use footage and photos you have permission to advertise.
- Verify prices, lot areas, availability, title information, travel directions, permitted uses and any seller or project disclosures.
- Review the starter notices in `privacy.html` and `terms.html`. Add the actual business identity, privacy contact, retention practices and any required local disclosures.
- Test on your phone and computer. Try the menu, gallery, video, chatbot, map and all contact methods.
- Check a 100 sqm calculation. Regular should show ₱300,000, prime ₱320,000 and corner or commercial ₱350,000.
- Submit one test inquiry through your own Jotform using test details. Confirm that it appears in your account, that notifications arrive, and that the confirmation works before spending on ads.

## Code map

| File at repository root | Purpose |
| --- | --- |
| index.html | Main page with numbered START and END comments for all 16 sections |
| config.js | Editable settings, prices, links, photos and answers |
| style.css | Colors and primary design |
| responsive.css | Phone, tablet and small-screen adjustments |
| animations.css | Intro and motion, including reduced-motion behavior |
| script.js | Navigation, photos, video, location, contact details and FAQ |
| calculator.js | Price calculator, draft inquiry and Jotform connection |
| chatbot.js | Preset questions, answers and agent links |
| thank-you.html | Optional post-submission landing page |
| privacy.html and terms.html | Editable starter notices |
| fonts, images and videos | Files loaded locally by the site |

## Local preview

Open `index.html` directly, or start a local HTTP server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`. Stop the server with Ctrl+C. Clipboard permissions and embedded third-party forms can behave differently when opening a file directly; use HTTPS on the deployed site.

## Extraction verification

The bundled source, logo, 12 landscape images, silent preview video, fonts, and font licenses were recovered directly from the PDF’s embedded archive. Website files were compared byte for byte with that archive. The GitHub layout keeps the same filenames and relative paths. No original prices, location, photos or contact placeholders were replaced with details from a different project version.

JavaScript syntax checks and all HTML, CSS and configured local asset references passed. Live visual and interaction tests could not be completed because this workspace has no usable local browser preview. The included deployment workflow was checked against GitHub’s current documentation, but was not run against a live repository. No repository was created and no website was published.
