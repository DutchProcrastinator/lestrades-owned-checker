# lestrades-owned-checker

A Tampermonkey userscript that shows on [Lestrade's](https://lestrades.com/) whether you already own each Steam game or DLC.

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. **[Click here to install the script](https://raw.githubusercontent.com/DutchProcrastinator/lestrades-owned-checker/main/lestrades-owned-checker.user.js)** and confirm in Tampermonkey.
3. Log in to [store.steampowered.com](https://store.steampowered.com/) in the same browser.
4. Open a bundle on Lestrade's. If Tampermonkey asks for access to `store.steampowered.com`, allow it.

Updates are installed automatically by Tampermonkey.

## What it does

Every Steam item gets a badge after its title:

- **✔ OWNED** (green): in your Steam library
- **✔ IN LIBRARY** (blue): in your Lestrade's library, but not found in your Steam library
- **✘ NOT OWNED** (red): not in your Steam library
- **? UNKNOWN** (grey): your Steam library could not be read, usually because you are not logged in to Steam in this browser

Bundle pages also show "You own X of Y Steam items in this bundle" under the title.

## Privacy

The list of owned apps comes directly from Steam (`dynamicstore/userdata`), using your browser's existing Steam login. It is cached locally in Tampermonkey for 10 minutes, so a new purchase can take that long to show up. The script doesn't send your library anywhere.

## License

GPL-3.0-or-later
