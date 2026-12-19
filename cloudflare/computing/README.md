# SCC computing integration

The live site uses the Cloudflare Worker school-connect-computing. Its LEARNING service binding points to school-connect-learning, the existing static Worker. The learning site uses dec54091. The four-level release is a09ae46c. The previous computing release was 80b6553f.

## Routing and recovery

- https://schoolconnectcambodia.com/ (exact) obtains the current public index from LEARNING and adds one deferred catalog link script. No request cookies or query strings are forwarded. Home requests now count as Worker invocations. The existing alternate /scc-study/ entry remains available if the binding fails.
- https://schoolconnectcambodia.com/scc-study/computing* serves the new page, image and integration script. The computing-preview path tests the original static entry with the script and normalizes the app path to /.
- The existing /scc-study/* route still serves the original assets. The migration Worker continues to handle the general wildcard. Do not upload the standalone computing folder as the entire static site.
- To undo the homepage addition, edit the existing exact HTTPS homepage route in Workers Routes and set it to school-connect-learning. Verify the original homepage, then remove only the computing-specific route if retiring the lab.

## Updating

Run the following from this directory with Node.js 20 or newer.

```
node build.mjs
node verify.mjs
node check-lessons.mjs
```

The build reads the bilingual HTML and thumbnail from artifacts/chuy-sala/public. The output worker.mjs is a complete ES module for school-connect-computing. Preserve the LEARNING service binding. Check the staged /scc-study/computing-preview#learn/computing address, then /#subjects, /#learn/computing, /scc-study/computing and /scc-study/computing?lang=km. Verify the original binary register, sign-in link and school map after a release. No Git-based auto-deployment is configured here.

The adapter relies on the current SCC catalog selectors. Future releases of the static site should check that the cards still appear and that the exact root route still points to the integration Worker. If the link is added directly in a later build, use the same data-scc-computing-link marker or retire the adapter.

## Lesson checks

The bilingual HTML contains all 22 experiments, with four difficulty settings and 88 two-question quizzes. Each course uses one model at every level. The concept question changes by level and the transfer question uses the model with different input values. Practice rounds are repeatable. Progress is stored in the current browser. The research level offers advanced prompts and model criticism.

The lesson test checks data, bilingual fields, transfer answers, nMOS current, and finite drawing coordinates with a simulated canvas. Check representative lessons in real browsers as well, including Khmer text, zoom, the progress indicators and changing difficulty.
