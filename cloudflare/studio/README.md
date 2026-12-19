# School Connect Cambodia · 353 classroom labs

Production Worker **school-connect-computing**, release **38308ed8**. The controls update builds on **2d5fdcd3**. The previous production release before these 353 activities was **9d0cd320**. The intermediate release 8b3a6808 used query strings for sharing. Use the final fragment links in class. The public root with query parameters may reach the older landing shell. No route, binding, database or account changes were made.

## In class

Open [the durian airliner](https://schoolconnectcambodia.com/#lab3-3) or use 3D Labs. On a narrow screen open Explore and the 3D viewer. Search by lesson topic, activity title or number. Copy link gives a classroom URL for the selected project. Use 3 and 309 to try numeric experiments, 37 to try the grammar challenge and 353 to study fair comparisons. Drag to rotate, select Adjust or Move to manipulate the model, and try the keyboard or the labeled controls. Check explains a result. Numeric labs let learners tap the plot and log up to three readings. Original lab & quiz opens the existing viewer where applicable. Specialist and computing projects link to their source lessons. Progress stays in the current browser under scc.353.* keys.

These are simplified interactive teaching models. Each project has its own scene description, challenge and feedback. Models use orthographic projection on a canvas, with common controls and reusable components. Some open-ended activities from the design catalogue are represented by a guided choice or ordered steps. Explanations and core tasks are in English. Controls, topic labels and discussion prompts include Khmer support.

## Exploring variables

The 122 numeric projects use 153 exact fields with step buttons and 37 short sets of tap choices. None of the 353 studio challenges uses a range input. The original viewer and separate specialist simulations keep their existing control schemes.

- Type a value with Khmer or Western digits. Comma and point decimal separators work. Arrow keys take one step. Where values can cross zero, the sign button changes the direction. Off-grid values are marked and require correction. An empty field never counts as zero.
- Record trial keeps the last three readings for this run. Changes are compared with the most recent saved reading or the starting result. Restore the reference or select an earlier reading. Restart, changing projects or closing the viewer clears these readings. Completion progress is separate.
- Open the graph and choose an input to vary while holding the other fixed. Tap a point on the graph to test the corresponding value. The outlined dot marks the reference if it lies on this slice.
- In [volleyball](https://schoolconnectcambodia.com/#lab3-329), try 30° and 60° and compare height and horizontal range. In [Tonlé Sap](https://schoolconnectcambodia.com/#lab3-10), compare dry, equal and flood levels. In [titration](https://schoolconnectcambodia.com/#lab3-324), approach the indicator change in smaller increments.
- In the 27 sequence projects, tap a numbered step to remove it or use Undo. In the 204 prediction activities, after solving a question, select another response to compare explanations.
- View contains camera steps and zoom controls. Adjust changes one variable at a time depending on the first drag direction. Tap and number controls remain available as alternatives.

## Build and verify

Use Node.js 22 or later. From the repository root run

```sh
mkdir -p qa
(cd cloudflare/computing && node build.mjs --live --biology --qa)
```

This compiles the content from this folder with the established computing, biology, geology, chemistry, waterfall and footer sources. The build writes the Worker module under cloudflare/computing/worker.mjs and a temporary answer fixture under qa/solutions.json. It checks all 353 entries and 21,693 numeric combinations. The r11 script appends the classroom loader to the preserved navigation code. The scene and activity payload loads on demand. Old navigation and first-generation studio paths are still served.

Use Playwright 1.56.1 with Chromium installed for the browser checks. Run from the repository root after the build. Set ORIGIN to an equivalent site running this Worker for isolated tests. The default target is the public site. Use a fresh disposable browser profile, as these tests exercise local progress. CHROMIUM may point to a local Chrome-compatible executable.

```sh
node qa/studio-all.cjs
node qa/studio-touch.cjs
node qa/studio-controls.cjs
```

The first suite completes all 353 projects at 1366 and 360 CSS pixels and checks 49 additional entry points at each width. The second exercises deep links, binary controls, language switching, pointer movement, direct selection and search at 320, 390, 820 and 1440 CSS pixels. The controls suite tests direct entry, Khmer digits, comparison, saved readings, invalid values, tap controls and instruments at 320, 360, 820 and 1366 CSS pixels. Emulation does not measure every physical phone or browser.

## Release checks and recovery

Verify that the public homepage uses computing-nav-r11.js, the studio script returns JavaScript and [the binary activity](https://schoolconnectcambodia.com/#lab3-309) opens. Confirm that the computing and Earth labs remain available. To revert this change, use the Cloudflare deployment history for school-connect-computing and select 2d5fdcd3 to keep the original 353 labs with its original LEARNING and LEGACY services. Review any subsequent production changes first.
