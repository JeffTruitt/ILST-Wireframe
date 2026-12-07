# ILST app (design rendering)

A runnable rendering of the ILST screens designed in the Claude Design canvas.

## Run
Double-click `start.bat` (or run `node server.js`). It serves this folder at http://localhost:5173 and opens the browser. It needs http, not file://.

## Navigation
The left panel follows the real ILST nav:
- Workspace: Projects, Comparisons, Market data
- Assumption Library: Entities, Chart of accounts, Scenarios, Assumption tables, Sign-off
- Governance
- Design views: every variant screen from the canvas (collapsed by default)

Items with no designed screen open a "not designed yet" page.

## Updating screens
Screens are the canvas `.dc.html` files, copied unchanged. Refine a screen in the design chat, then copy the updated files here. `app.js` and `app.css` hold the app chrome (nav panel) and hide each screen's placeholder sidebar.

## Files
- `support.js`: canvas runtime
- `vendor/highcharts.js`: Highcharts 12.1.2
- `ds/`: Console design tokens and components
- `app.js`, `app.css`, `placeholder.html`, `index.html`: app shell
