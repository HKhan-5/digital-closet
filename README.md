# My Wardrobe
Run locally: `npm install`, then `npm run dev`.

Publish: set Settings > Pages > Source to "GitHub Actions".

The page background is `src/assets/leopard-print-bg.jpg`; replace that file to change it.
Your closet is saved in your browser. Use Backup to export it as a zip.
Background removal uses @imgly/background-removal (AGPL); it downloads its model on first use.
UI components in `src/components/ui` are written in the shadcn/ui style.

## File Structure
```
digital-closet/
  index.html                  Page shell, tab title, heading font
  package.json                Libraries and npm commands
  vite.config.js              Build settings, Tailwind plugin, the "@" shortcut for src/
  components.json             Settings for the shadcn command-line tool
  jsconfig.json               Lets your editor understand "@/..." imports
  README.md                   Short setup notes
  .github/workflows/deploy.yml   Publishes the site to GitHub Pages
  public/                     Files served as-is, such as favicon.ico (optional)
  src/
    main.jsx                  Starts the app and loads the CSS
    App.jsx                   Page frame: background, top bar, side gutters, routes
    themes.js                 Default theme colours and the code that applies them
    assets/
      leopard-print-bg.jpg    The classic theme's background picture
    lib/
      utils.js                The cn() helper shadcn components use
    styles/
      index.css               Tailwind setup and the colour variables
    state/
      ClosetContext.jsx       Holds all closet data, loads and saves it, undo shortcuts
    hooks/
      useHistory.js           Undo and redo logic
    db/
      storage.js              Saves and loads the closet in the browser
      backup.js               Exports and imports the zip (YAML file plus pictures)
    images/
      resize.js               Shrinks photos on upload
      removeBackground.js     Background removal (runs in the browser)
      crop.js                 Cuts out the part of a photo you selected
      suggest.js              Guesses an item's category from its photo
      exportFit.js            Draws the outfit to a PNG for Download photo
    pages/
      Closet.jsx              Home: stacked outfit rows, Shuffle, browse grid
      DressingRoom.jsx        Outfit on a body, size sliders, download, body choice
      AddItem.jsx             Upload or paste, crop, remove background, name, save
    components/
      NavBar.jsx              Top bar: links, Undo, Redo, Theme, Backup
      Background.jsx          The full-screen background picture or colour
      ThemePanel.jsx          Theme presets and colour pickers
      BackupMenu.jsx          Export and import buttons
      ItemCarousel.jsx        One outfit row with arrows and Lock
      CategoryBar.jsx         Category buttons for browsing
      ItemGrid.jsx            Tiles for one category, with edit and delete
      EditItem.jsx            Popover to rename an item or change its category
      OutfitCanvas.jsx        The dressing-room stage, with draggable clothes
      FitControls.jsx         Size and rotate sliders
      layout.js               Categories, stacking order, starting positions
      ui/                     shadcn components: button, card, input, label,
                              select, slider, popover
```

DISCLAIMER: This was made using Claude ai
