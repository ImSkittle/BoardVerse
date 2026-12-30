# BoardVerse

BoardVerse is a board-game library project. Phase 1 includes the responsive website shell, game library, UNO collection, and individual UNO variant information pages.

## What works in Phase 1
- Home page and game library navigation
- UNO collection page
- UNO Classic, UNO Flip, UNO No Mercy, and UNO All Wild information pages
- Responsive layout for desktop and mobile
- Basic search/filter in the game library
- Netlify build configuration

## What is not built yet
- Actual playable UNO engine
- Local pass-and-play
- Online rooms, matchmaking, or realtime multiplayer
- Accounts, chat, and persistent game settings

These are planned for later phases. The buttons that say "Coming in a later phase" are intentionally not presented as working gameplay.

## Run on your computer

You need Node.js 20 or newer.

1. Install Node.js from https://nodejs.org/ (choose the LTS version).
2. Open this project folder in a terminal.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local address shown in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

## Publish with GitHub + Netlify (beginner-friendly)

### A. Put the project on GitHub
1. Create or sign in to https://github.com/.
2. Create a new repository named `boardverse`. For a first setup, choose Public if you want collaborators to view it; Private is also fine.
3. On the repository page, choose **Add file → Upload files**.
4. Extract the downloaded `BoardVerse-Phase-1.zip` on your computer.
5. Upload the contents inside the `BoardVerse` folder (not the ZIP file itself). Make sure `package.json`, `index.html`, and `src` are at the top level of the repository.
6. Commit the changes.

### B. Publish on Netlify
1. Create or sign in to https://www.netlify.com/.
2. Choose **Add new project → Import an existing project**.
3. Connect GitHub and choose your `boardverse` repository.
4. Netlify should detect the settings. Use:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Choose **Deploy**.
6. When the deployment finishes, Netlify gives you a public website URL ending in `netlify.app`.

Whenever you push new changes to the connected GitHub repository, Netlify can automatically build and publish the update.

## Project structure

```text
src/
  components/
    Header.tsx
    Footer.tsx
    GameTile.tsx
  data/
    games.ts
  pages/
    HomePage.tsx
    LibraryPage.tsx
    UnoPage.tsx
    VariantPage.tsx
  App.tsx
  main.tsx
  styles.css
```

## Collaboration rules
- Keep the default branch stable.
- Use a separate branch for a feature or experiment.
- Make small, focused commits.
- Before merging AI-generated changes, run `npm run build`.
- Do not put passwords, API keys, or private tokens in the repository.
- Ask contributors to explain which files they changed and why.
