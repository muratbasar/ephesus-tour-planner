# Ephesus Tour Planner

Compare two Ephesus quotes for the same party. Separate group prices from per-person costs and see what still needs a price.

[Open the interactive tool](https://muratbasar.github.io/ephesus-tour-planner/) · [Download the project](https://github.com/muratbasar/ephesus-tour-planner/archive/refs/heads/main.zip)

## Compare like for like

Choose **Try sample figures**. For four guests, a group price of 200 plus 20 per person for tickets and 40 in shared extras totals 320. A second quote at 70 per person including admission, plus 10 in shared costs, totals 290. The difference is 30 for the whole group. These numbers are examples.

Use one currency for all amounts. Enter zero for a confirmed inclusion, and leave unknowns blank. Changing currency clears prices to prevent accidental relabelling. The calculation uses integer cents and rounds only the displayed per-person average. Check the route, pickup, duration and cancellation terms separately.

## Run locally

Extract the archive and open `index.html` in a browser. The tool works from the local files without a build step or a network connection. It keeps inputs in the tab and uses no analytics or external scripts. Use **Print** to save a PDF.

The calculations and interface live in `app.js`. Run `node --test test.cjs` with Node.js 20 or newer to check the logic. No packages are required.

## Planning references

These related pages on **tourtoephesus.com** are part of the publisher’s travel portfolio.

- [Private Ephesus Tour](https://tourtoephesus.com/tours/kusadasi-ephesus-shore-excursion/) — Check what the Kuşadası port itinerary includes.
- [Ephesus Tours from Izmir](https://tourtoephesus.com/tours/izmir-port-ephesus-shore-excursion/) — Use the İzmir port pickup when comparing travel costs.
- [Half Day Ephesus Tour](https://tourtoephesus.com/tours/kusadasi-express-ephesus-shore-excursion/) — Compare a shorter Kuşadası excursion against the longer option.
