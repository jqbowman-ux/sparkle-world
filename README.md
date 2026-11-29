# Elowyn's Sprinkle World

A dress-up, maze and little-Lock-Haven game for Elowyn. It has no ads, no tracking and no in-app purchases, and it works offline once it's installed.


## Files
Upload all of these together to the same folder:
- `index.html`: the whole game
- `voice.mp3`: the recorded voice clips (narrator and townspeople)
- `manifest.webmanifest`: the app name and icon for the home screen
- `sw.js`: offline support
- `icon-180.png`, `icon-192.png`, `icon-512.png`: home-screen icons

## Put it online (free, GitHub Pages)
1. On github.com, create a new **public** repo. The repo name shows up in the web address, so pick something generic like `sprinkle-world`.
2. Click **Add file → Upload files**, drag in all seven files above, and commit.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then pick `main` and `/ (root)`, and save.
4. Wait about a minute. Your game will be at `https://YOUR-USERNAME.github.io/sprinkle-world/`.

Another option is Netlify Drop (app.netlify.com/drop). From a computer, drag the folder onto that page.

## Install it on the iPad
1. Open the link in **Safari**. Other browsers can't add web apps to the home screen.
2. Tap **Share → Add to Home Screen → Add**.
3. Open it from the home screen once while you're on Wi-Fi. After that, it works offline.

To lock the iPad to the game, use **Settings → Accessibility → Guided Access**. Turn it on, open the game, then triple-click the top (or home) button.

## What's inside
- **Dress up:** Elowyn and her puppy, with a magic wand that makes a surprise outfit.
- **Mazes:** 60 levels across 6 worlds. Candies are counted out loud, and keys, gates, slides and friends to rescue add thinking puzzles. Hints appear when she's stuck.
- **Town:** a Lock Haven free-roam map with Elowyn's own pink house, 13 townspeople to befriend (hearts, quests, a Friends book), 12 hidden gifts and 11 mini-games: ice cream, Pizza King, Piper Cub, the Roxy, ducks, playground, school, fire station, bakery, farmers market and the train.
- **My house:** four rooms to decorate by dragging furniture around, about 80 items to unlock, and friends who come over for a party.
- **Sprinkle School:** 10 learning games that adjust to her level: counting, numbers, shapes, patterns, sorting, letters (her name first), memory, Puppy Says (self-control), puzzles and feelings. The grown-ups panel shows her progress.

## Grown-ups panel
Hold your finger on the title "Elowyn's Sprinkle World" for about a second. From there you can unlock every prize or start over.

## Tweaks
- **Voice:** Every line is pre-recorded with a neural voice (Kokoro, open source) and stored in `voice.mp3`, so it works offline. Her name is recorded as "EL-oh-win". If a line is ever missing, the iPad's own voice reads it instead.
- **Updating the game:** Upload the new `index.html`, `sw.js` and `voice.mp3` over the old ones on GitHub (Add file → Upload files, then commit). The iPad downloads the update in the background, so close the game and open it again to see it. If you ever edit the files yourself, also bump the version in `sw.js` (`elowyn-v4` → `elowyn-v5`, and so on).
- **Sound:** Speech and sound effects follow the iPad's volume. If you hear nothing, check the volume and the silent switch.
