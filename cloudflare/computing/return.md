The shared back-to-top script runs once per page. It is included in the learning navigation and in the two legacy toolbar routes on school-connect-computing. The original static toolbar is saved verbatim with SHA-256 2b96d19263303035b23175b08c0cadac5631b3fb4bd8bd6ba49ed32b81bdf50a.

- https://schoolconnectcambodia.com/assets/gamebar-2b96d1926330.js
- https://schoolconnectcambodia.com/scc-study/assets/gamebar-2b96d1926330.js

Remove these two exact route assignments before rolling back to 32166e37 or earlier. If a future build changes the toolbar filename, include return.js in the new build with the CSS substitution from build.mjs, or update the two paths and source together.
