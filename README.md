# Elowyn's Sprinkle World

A dress-up, maze and little-Lock-Haven game for Elowyn. It has no ads, no tracking and no in-app purchases, and it works offline once it's installed.

**What's inside:** a dress-up closet for her girl and puppy, 30 mazes that each win a new outfit item, and a tap-to-walk town based on Lock Haven. The town has the Riverwalk and beach, Pizza King, the Roxy, an ice cream shop, a school, a playground, and the Piper museum and Cub. Each place has an activity, and 12 gifts are hidden around town.

## Files
Upload all of these together to the same folder:
- `index.html`: the whole game
- `manifest.webmanifest`: the app name and icon for the home screen
- `sw.js`: offline support
- `icon-180.png`, `icon-192.png`, `icon-512.png`: home-screen icons

## Put it online (free, GitHub Pages)
1. On github.com, create a new **public** repo. The repo name shows up in the web address, so pick something generic like `sprinkle-world`.
2. Click **Add file → Upload files**, drag in all six files above, and commit.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then pick `main` and `/ (root)`, and save.
4. Wait about a minute. Your game will be at `https://YOUR-USERNAME.github.io/sprinkle-world/`.

Another option is Netlify Drop (app.netlify.com/drop). From a computer, drag the folder onto that page.

## Install it on the iPad
1. Open the link in **Safari**. Other browsers can't add web apps to the home screen.
2. Tap **Share → Add to Home Screen → Add**.
3. Open it from the home screen once while you're on Wi-Fi. After that, it works offline.

To lock the iPad to the game, use **Settings → Accessibility → Guided Access**. Turn it on, open the game, then triple-click the top (or home) button.

## Grown-ups panel
Hold your finger on the title "Elowyn's Sprinkle World" for about a second. From there you can unlock every prize or start over.

## Tweaks
- **Name pronunciation:** If the iPad voice says her name wrong, open `index.html`, find `SAY_NAME`, and spell her name the way it sounds (for example `'Ello-win'`).
- **Updating the game:** Upload the new `index.html` and `sw.js` over the old ones on GitHub (Add file → Upload files, then commit). The iPad downloads the update in the background, so close the game and open it again to see it. If you ever edit the files yourself, also bump the version in `sw.js` (`elowyn-v2` → `elowyn-v3`, and so on).
- **Sound:** Speech and sound effects follow the iPad's volume. If you hear nothing, check the volume and the silent switch.
