# SCC learning navigation and computing integration

The live site uses the Cloudflare Worker school-connect-computing. Its LEARNING service binding points to school-connect-learning, the existing static Worker. Release b5fdbb6f adds the three chemistry labs to 0b8e935d. Release 0b8e935d adds the Fulbright correction and versioned script. Release ad849fab supports returning browsers. The preceding version ffb4d1aa adds the resource corrections to the DNA and navigation release 8c7033e0. The previous navigation release was ce280b59. The learning site uses dec54091. The four-level release and rollback target for the navigation upgrade is a09ae46c. The previous computing release was 80b6553f.

## Interactive Earth

Release 98f5c04e adds the English and Khmer explorer at https://schoolconnectcambodia.com/#learn/earth/geology. Roll back to 0114ad0a if needed. No binding or route changes. The r8 navigation script loads /scc-study/computing-earth-v1.js on demand for geology. Earlier script URLs remain supported. The loader and engine live together in ../geology/geology.js with an EARTH MODULE separator. Only a successful mount replaces the default rock diagram. The original reading, comparison, worksheet and assessments remain available.

The sphere uses a resized [Blue Marble texture](https://github.com/vasturiano/three-globe/blob/fe672d0d5cd1c501966e64eeb8014c3e1374ed76/example/img/earth-blue-marble.jpg) from NASA via three-globe. The 5,824 [PB2002](https://doi.org/10.1029/2001GC000252) steps are credited to Peter Bird and [Hugo Ahlenius / Nordpil and csterling](https://github.com/fraxen/tectonicplates) under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). Segments are grouped by pair and type with coordinates rounded to 0.01 degrees. The highlighted arc is a teaching guide. Individual earthquake locations do not identify the responsible fault. The cutaway exaggerates crust thickness. The depth scale uses 7 km and 35 km example crusts.

The visible map checks [USGS earthquake reports](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) every minute. Reports may be delayed, revised or incomplete. Use the timestamp and status. The plate model and cutaway work independently of the event stream. No sample events are substituted. Run ../geology/geology.spec.mjs in Playwright with SCC_CANDIDATE=0 for production checks, including simulated feed failures.

## Footer and navigation recovery

Release 0114ad0a adds ../footer/footer.js to the r7 navigation script with r6 and earlier URLs retained. Roll back to ab1a4991 if necessary. There are no changes to bindings, routes, access policies, authentication or the fundraising destination.

The eight help links are local hash routes. The reported overlap did not reproduce with ordinary desktop and touch navigation. The recovery code targets a specific service-denied panel coexisting with a healthy learning page. It replaces the detached panel with an inline English or Khmer notice. It does not retry blocked requests, inspect cross-origin frames or alter HTTP responses. An extension overlay isolated from the page or a denial on another site may still need separate diagnosis.

Run ../footer/footer.spec.mjs with Playwright to exercise the real links, back navigation, a simulated overlay, dismissal, timeout and preservation of other error content. If the issue recurs, collect the affected link, browser and whether it happens in a private window. Do not collect credentials or cookies.

## Homepage waterfall

Release ab1a4991 improves visibility through the homepage Discovery and subject links. The r6 navigation script keeps the earlier r5 through r2 URLs working. The browser tests measure screenshot differences across the visible area beside Discovery at six viewport sizes, then check pausing, search, navigation and accessibility settings. The release can be rolled back to b1f527dc.

Release b1f527dc adds the homepage waterfall to b5fdbb6f. The r5 navigation script includes ../waterfall/waterfall.js and still accepts the r2, r3 and r4 asset URLs. It reuses the Monsoon falls artwork at /scc-study/art/scene0.webp. The canvas uses a 1348 × 758 reference frame for the rock ledges. Update the ledges if replacing the artwork. It is decorative, excluded from the accessibility tree and ignores all pointer input. Pausing the backgrounds or choosing reduced motion leaves the still image in place. High contrast and data saving skip the effect. Leaving home removes the layers. The browser checks are in ../waterfall/waterfall.spec.mjs.

## Chemistry release

The chemistry module in ../chemistry/chemistry.js joins the navigation script at build time. The learning site and its titration lab stay on the original static Worker. The new module attaches to the main learning application and leaves the other routes intact. The chemistry release introduced the r4 navigation asset. The earlier r2 and r3 asset names remain available.

- https://schoolconnectcambodia.com/#chemistry
- https://schoolconnectcambodia.com/#matter/motion
- https://schoolconnectcambodia.com/#reactions
- https://schoolconnectcambodia.com/#instruments

These are classroom models. Instrument curves are illustrative and the reaction cards show selected structures. Review Khmer vocabulary with a chemistry teacher before using the examples for graded work.

The standalone Playwright suite in ../chemistry/chemistry.spec.mjs runs on the published site by default. The original preflight used SCC_CANDIDATE=1 to load the chemistry script only inside the test browser before production activation. To restore the immediately preceding configuration, use Worker version 0b8e935d. No binding, DNS or route changes are needed for this rollback.

## Biology release

The public lesson at https://schoolconnectcambodia.com/#learn/life/molecular-biology opens on the rotating helix. The same lesson appears on a direct visit to https://schoolconnectcambodia.com/biology. Search for DNA from the homepage to check discovery.

Keep both Worker service bindings. LEARNING serves the original learning site. LEGACY points to school-connect-migration and supplies the public HTML for the two additional exact HTTPS routes /biology and /launchpad. The latter applies the two embassy link corrections to the rendered page. The same change is recorded in GlobalUniversityHub.tsx for future builds of the original app.

Before restoring ce280b59 or any version that predates those two routes, remove the two exact routes from school-connect-computing so the existing migration wildcard serves them again. Verify both pages before and after the rollback. Preserve the original wildcard and all other unaffected routes.

The exact HTTPS page routes /charities and /disaster-prep apply the same link and label changes to browsers with older cached modules. Remove both of these exact page routes before rolling back to a version older than ad849fab. Preserve the migration wildcard.

The two exact HTTPS paths /assets/DisasterPrepPage-B9ZnIAOo.js and /assets/CharityDirectory-ayLRlZYl.js use LEGACY to update outdated links and their labels in both languages. These changes are also present in the original page sources. The check at /scc-study/computing-linkcheck should report two empty lists. Before rolling back to 8c7033e0 or earlier, remove these two specific asset routes so the original assets load. This would also restore outdated links. Retire the two routes once the source fixes are live on new asset hashes.

## Routing and recovery

- https://schoolconnectcambodia.com/ (exact) obtains the current public index from LEARNING and adds the catalog compatibility script and navigation script. No request cookies or query strings are forwarded. Home requests now count as Worker invocations. The existing alternate /scc-study/ entry remains available if the binding fails.
- https://schoolconnectcambodia.com/scc-study/computing* serves the new page, image and integration script. The computing-preview path tests the original static entry with the script and normalizes the app path to /.
- The existing /scc-study/* route still serves the original assets. The migration Worker continues to handle the general wildcard. Do not upload the standalone computing folder as the entire static site.
- To undo the homepage addition, edit the existing exact HTTPS homepage route in Workers Routes and set it to school-connect-learning. Verify the original homepage, then remove only the computing-specific route if retiring the lab.

## Updating

Run the following from this directory with Node.js 20 or newer.

```
node build.mjs --live --biology
node --check navigation.spec.mjs
```

The default build stages changes at /scc-study/computing-preview and /scc-study/computing-pilot. For the first rollout the default build preserves the pre-navigation homepage. For subsequent releases, keep the deployed navigation enabled on public routes when adding a candidate, or stage on an isolated Worker. Use both --live and --biology for production. The live build also enables biology by default to prevent accidental removal. Both builds run the navigation, original Worker and full lesson checks and delete a failed build. The build reads the bilingual HTML and thumbnail from artifacts/chuy-sala/public. The output worker.mjs is a complete ES module for school-connect-computing. Preserve the LEARNING and LEGACY service bindings. Check the staged /scc-study/computing-preview#learn/computing address, then /#subjects, /#learn/computing, /scc-study/computing and /scc-study/computing?lang=km. Verify the original binary register, sign-in link and school map after a release. No Git-based auto-deployment is configured here.

The adapter relies on the current SCC catalog selectors. Future releases of the static site should check that the cards still appear and that the exact root route still points to the integration Worker. If the link is added directly in a later build, use the same data-scc-computing-link marker or retire the adapter.

## Lesson checks

The bilingual HTML contains all 22 experiments, with four difficulty settings and 88 two-question quizzes. Each course uses one model at every level. The concept question changes by level and the transfer question uses the model with different input values. Practice rounds are repeatable. Progress is stored in the current browser. The research level offers advanced prompts and model criticism.

The lesson test checks data, bilingual fields, transfer answers, nMOS current, and finite drawing coordinates with a simulated canvas. Check representative lessons in real browsers as well, including Khmer text, zoom, the progress indicators and changing difficulty.

## Navigation release

The bilingual index in subjects.json comes from the 16 public subject grids and the Arcade. Keep original hash paths when updating titles. Refresh the index when courses or games change. Computing lesson titles are read directly from the course HTML at build time. Extra search terms, direct simulation links and program order are in navigation.js. A query can be passed to the original All pages or Videos filters. The school map stays independent and contains no school record data in this index.

The navigation module attaches after the existing application. The underlying service, binary register, fundraising, accounts, saved pages, quizzes and lesson URLs remain on their existing handlers. Persistent guided progress and pinned items use separate scc.nav keys in the browser. No student data is sent to an additional service. Guide completion marks are self-reported and computing quiz records are kept separately. The guided path combines an introductory hardware sequence with the 22 lessons. The 18 original topics remain independently available.

Preview and live checks for connected browsers are provided in navigation.spec.mjs. In a test environment with @playwright/test and Chromium installed, run the following from this folder after staging and again after activation.

```
npx playwright test navigation.spec.mjs --workers=1
SCC_LIVE=1 npx playwright test navigation.spec.mjs --workers=1
npx playwright test legacy.spec.mjs --workers=1
```

The browser tests cover narrow phones and desktop, home search, the bilingual catalog, media, quizzes, route availability and detection of missing topic links. They require the remote site. The build itself runs the offline checks. The legacy audit visits each public directory entry at 1366, 390 and 360 pixels. Login redirects count as protected pages. Outbound checks capture the first HTTP status from reviewed public hosts. Manually inspect redirects, timeouts and access restrictions. Review human translations separately. Never publish preview-only assets in place of the full static Worker.

For rollback use the Cloudflare deployment history of school-connect-computing. Restore the indicated known-good version without changing the LEARNING binding, DNS, other Workers, or stored student progress.
