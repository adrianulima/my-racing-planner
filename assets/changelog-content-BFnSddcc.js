import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{h as t}from"./dnd-BrDrxPvD.js";import{_ as n,g as r}from"./react-vendor-BDyMIk60.js";import{Sn as i,bn as a,lt as o,ut as s}from"./ui-C58GVIEq.js";import{t as c}from"./vendor-DeQ8Uz_t.js";import{l,m as u}from"./index-AiGcmxl0.js";import{t as d}from"./useDialogTracking-BvzmZ4N1.js";var f=n(),p=e(t(),1),m=r();function h(){let e=(0,f.c)(3);d(u.Changelog);let t;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=[],e[0]=t):t=e[0],(0,p.useEffect)(g,t);let n;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(n={component:`h1`,props:{hidden:!0}},e[1]=n):n=e[1];let r;return e[2]===Symbol.for(`react.memo_cache_sentinel`)?(r=(0,m.jsx)(c,{options:{overrides:{h1:n,h2:{component:i,props:{size:`md`,mt:2}},p:{component:a},ul:{component:s},li:{component:o}}},children:`# Racing Planner Change Log

All notable changes to the **"Racing Planner"** project will be documented in this file.

## 0.11.5

- Updated with data of Season 1 2027

## 0.11.4

- Fix missing localization keys for de, fr, pl and ru
- Small data update with lates iRacing changes to track names and series cars

## 0.11.3

- Forgot to update the season label at the top

## 0.11.2

- Updated with data of Season 4 2026

## 0.11.1

- Added content owned count to series page rows
- Fix a crash when unfavorite a series from the season page with participation credit program enabled

## 0.11.0

- Added "Hide past weeks" toggle to My Season and My Schedule
- Added week-off checkboxes to let you exclude specific weeks from the Shop Guide
- Added car names on Ring Meister series Season page cells
- Added option to unfavorite series directly from Season page

## 0.10.3

- Updated removing week 13 series

## 0.10.2

- Updated with data of Season 3 2026

## 0.10.1

- Added option to remove/add wished items from the "cart" at the shop page

## 0.10.0

- Added swap-axis control to My Season table

## 0.9.1

- Added My Schedule section on Help page
- Added race duration to My schedule
- Added missing translations of the Help page to some languages
- Added missing analytics to print button

## 0.9.0

- Added My Schedule page - thanks Chris Kent
- Added print option to My Schedule page
- Removed the option to hide rain chance and reorder columns for more simplicity
- Renamed "My Season Planner" page title to just "My Season"
- Added language selection with persistent user preference
- Added translations for English, Spanish, Brazilian Portuguese, German, French, Russian, Korean, Simplified Chinese, and Polish
- Add analytics tracking for various user interactions and events

## 0.8.14

- Fix for 'Export My Content' dialog immediately closing - thanks Chris Kent

## 0.8.13

- Reverted Laguna Seca forced to be free, I was told by u/StrykerVenom it's not been free for new subs since September 2025

## 0.8.12

- Updated season data
- Fixed Laguna Seca showing as not free, this is coming from iRacing API as this, I hardcoded it.
- There were many updates behind the scenes upgrading libraries and cleaning up the code

## 0.8.11

- Fixed an issue with the weeks ordering when a series that doesn't have 12 weeks was added first
- Some code clean up and performance improvements

## 0.8.10

- Updated with data of Season 2 2026

## 0.8.9

- Updated with data of Season 1 2026
- Removed temporary banner that warned about the delay on the update

## 0.8.8

- Added a banner to warn about the 2026 season 1 update delay

## 0.8.7

- Improved participation credit program header to count with wish tracks

## 0.8.6

- Fix for Charlotte Motor Speedway not being free from iRacing API

## 0.8.5

- Updated history data
- Added tooltip with schedule description to the race duration in the series table

## 0.8.4

- Update with data of Season 4 of 2025
- Made chance of rain tooltip faster

## 0.8.3

- Added race length and repeating schedule to the Series header tooltip
- Added series license to the Series header tooltip
- Improved content count by unique and total at the Series Page

## 0.8.2

- Fixed some cases where Nürburgring Combined was not found and was showing empty at the season table

## 0.8.1

- Update with data of Season 3 of 2025

## 0.8.0

- Renamed to Racing Planner and some configs to work on new domain

## 0.7.9

- New selector in settings popover to display track rain chance

## 0.7.8

- Fixed an issue with the export link loading content when there is no data for wish car or tracks

## 0.7.7

- Fix problem with series like Ring Meister by Ricmotech when activate the option to show participation on the credit program

## 0.7.6

- New selector in settings popover to display track participation view
- Track participation view shows if user has enough tracks to earn credits from a series

## 0.7.5

- Fixed another issue caused by previously favorite series was removed in the new season

## 0.7.4

- Fixed an issue with the tracks not being found at the checkout page

## 0.7.3

- Fixed an issue caused by previously favorite series was removed in the new season

## 0.7.2

- Update with data of Season 2 of 2025
- Added current season text to top bar

## 0.7.1

- Replaced drag control by a swap button to reorder series columns at the season table
- Removed Retired tracks from My Tracks table

## 0.7.0

- Added Tracks Usage History page
- Removed Info Link to iRacing members site on Content tables

## 0.6.4

- Added link to Volume Discount blog post on iRacing site
- Fixed cases where content bellow $6 were counting to volume discount

## 0.6.3

- Added Filter to My Series table to show only favorite series
- Added Filter to My Cars and My Tracks to show only selected check state

## 0.6.2

- Little improvement to license badge, looking better on light theme
- Added track config to season planner table
- Track highlight color more subtle on the season planner table

## 0.6.1

- Updated Season Series getting latest data from iRacing
- Fixed My content wrong position on mobile bottom navigation bar

## 0.6.0

- Implemented top bar and moved some items from the navigation bar.
- Separated the Privacy Policy from the About page into a dedicated page.
- Implemented an infinite table instead of pagination.
- Fixed incorrect width of the series table empty state.
- Added a changelog dialog that automatically loads from repo's markdown file.
- Made week column of the season table sticky
- Implemented preferences transfer to other devices using url and qr code
- Implemented ui notification store and added to privacy policy and changelog buttons

## 0.5.3

- Improved performance of the season table when clicking track checkboxes.
- Fixed issue where the "Tracks Used" table broke with a small number of tracks.
- Improved Wishlist display on small screens.

## 0.5.2

- Fixed crash when a track is undefined in the season table.

## 0.5.1

- Fixed styling of the empty "Tracks Used" table.
- Fixed sticky header in the "Tracks Used" table.
- Implemented header collapse on page content scroll.

## 0.5.0

- Improved car switching in series to show cars in the season planner table.
- Added option for special promotions in some countries.
- Removed the sticky header from season planner settings; it is now always enabled.

## 0.4.2

- Improved text styles and fixed typos on the Help page.
- Added a sticky header to season planner settings.
- Added a smooth transition for the sticky header.

## 0.4.1

- Fixed hover highlight on "More Menu" in light color mode.
- Added "Buy Me a Coffee" link.
- Merged About and Privacy Policy pages.
- Replaced buttons with anchors in navigation menu items.

## 0.4.0

- Added lazy loading for images.
- Added Hash Router using Wouter.
- Added Google Analytics for page visits and outbound clicks.
- Added Privacy Policy page.
- Added instructions for PWA on Android and iOS.

## 0.3.5

- Improved code splitting by lazy-loading pages.
- Made tables scroll to the top when changing pages.
- Disabled text selection on images and button text.
- Reduced header height on small screens.

## 0.3.4

- Fixed checkout button link.
- Improved spacing in the left navigation menu for small screens.
- Adjusted navigation colors to better match iRacing.com.
- Added version number to the About page.
- Fixed container shadow being cut off due to overflow.

## 0.3.3

- Improved PWA safe area.
- Added iOS PWA icon.
- Changed colors to better match iRacing.com.

## 0.3.2

- Fixed viewport height bug on iOS devices related to using \`100vh\` instead of \`100dvh\`.

## 0.3.1

- Improved Season Planner table cell colors.

## 0.3.0

- Fixed responsiveness issues of the main container.
- Fixed responsiveness issues of tables and pages.
- Improved navigation on small screens.

## 0.2.1

- Fixed app logo path.

## 0.2.0

- Implemented About page.
- Implemented Help dialog.
- Automatically open Help dialog on first visit.
- Improved empty states.

## 0.1.0

- Initial release.
`}),e[2]=r):r=e[2],r}function g(){l()}export{h as default};