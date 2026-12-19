# SCC learning navigation and computing integration

The live site uses the Cloudflare Worker school-connect-computing. Its LEARNING service binding points to school-connect-learning, the existing static Worker. The navigation release is ce280b59. The learning site uses dec54091. The four-level release and rollback target for the navigation upgrade is a09ae46c. The previous computing release was 80b6553f.

## Routing and recovery

- https://schoolconnectcambodia.com/ (exact) obtains the current public index from LEARNING and adds the catalog compatibility script and navigation script. No request cookies or query strings are forwarded. Home requests now count as Worker invocations. The existing alternate /scc-study/ entry remains available if the binding fails.
- https://schoolconnectcambodia.com/scc-study/computing* serves the new page, image and integration script. The computing-preview path tests the original static entry with the script and normalizes the app path to /.
- The existing /scc-study/* route still serves the original assets. The migration Worker continues to handle the general wildcard. Do not upload the standalone computing folder as the entire static site.
- To undo the homepage addition, edit the existing exact HTTPS homepage route in Workers Routes and set it to school-connect-learning. Verify the original homepage, then remove only the computing-specific route if retiring the lab.

## Updating

Run the following from this directory with Node.js 20 or newer.

```
node build.mjs
node --check navigation.spec.mjs
```

The default build stages changes at /scc-study/computing-preview and /scc-study/computing-pilot. For the first rollout the default build preserves the pre-navigation homepage. For subsequent releases, keep the deployed navigation enabled on public routes when adding a candidate, or stage on an isolated Worker. Run node build.mjs --live for the public version. Both builds run the navigation, original Worker and full lesson checks and delete a failed build. The build reads the bilingual HTML and thumbnail from artifacts/chuy-sala/public. The output worker.mjs is a complete ES module for school-connect-computing. Preserve the LEARNING service binding. Check the staged /scc-study/computing-preview#learn/computing address, then /#subjects, /#learn/computing, /scc-study/computing and /scc-study/computing?lang=km. Verify the original binary register, sign-in link and school map after a release. No Git-based auto-deployment is configured here.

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
```

The browser tests cover narrow phones and desktop, home search, the bilingual catalog, media, quizzes, route availability and detection of missing topic links. They require the remote site. The build itself runs the offline checks. Review human translations separately. Never publish preview-only assets in place of the full static Worker.

For rollback use the Cloudflare deployment history of school-connect-computing. Restore the indicated known-good version without changing the LEARNING binding, DNS, other Workers, or stored student progress.
