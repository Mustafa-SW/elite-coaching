# Elite Coaching website

Built with React and Next.js.

## Run on your computer
1. Install Node.js (version 20.9 or newer).
2. In this folder run `npm install`, then `npm run dev`.
3. Open http://localhost:3000

## Change text, prices or contact details
Edit `components/content.js`. The home and about paragraphs are in `components/Site.jsx`, and the policies are in `components/Terms.jsx`.

## Put it online
- **Vercel:** push this folder to GitHub, then import the repository at vercel.com. No settings needed. Check the plan terms, as free hosting tiers may exclude commercial sites.
- **Any other host:** run `npm run build` and upload the contents of the `out` folder to the root of your domain.

## Phone and desktop
The layout adapts to any screen size. Once the site is online, visitors can use "Add to Home Screen" (phone) or "Install" (desktop browsers that support it) to open it like an app. It needs an internet connection and is not a Play Store or App Store app.

## Register Now buttons
These open WhatsApp with a pre-filled message. No online payment is collected by the website.
