# HPE Experience Library

Exploring an internal, searchable reference library of HPE product experiences: screens, end-to-end flows, and reusable UX patterns.

Inspired by Mobbin's browsing and discovery model, using HPE-owned or explicitly approved content rather than copying Mobbin's content or branding.

## Live link

**[Open the HPE Experience Library](https://cillianhpe.github.io/ExperienceLibrary/)**

This is the public site, published from the [CillianHPE/ExperienceLibrary](https://github.com/CillianHPE/ExperienceLibrary) repository. Each push to `main` there rebuilds it through `.github/workflows/pages.yml`.

A private copy is published from the [HPE-Networking-Restricted/hpe-experience-library](https://github.com/HPE-Networking-Restricted/hpe-experience-library) repository at <https://jubilant-invention-mkp221e.pages.github.io/>. It opens only for people signed in to GitHub with access to that repository.

## Purpose

Help HPE designers and engineers find real product examples, compare approaches across products, and reuse established patterns instead of starting from scratch.

## Exploration scope

- Browse screens and multi-step flows by product, task, and UX pattern.
- Search and filter examples using consistent metadata.
- View examples in context, including product, version, capture date, source, and relevant design references.
- Curate collections for design research and team discussions.
- Connect examples to the HPE Design System and Design to Code where useful.

## Questions to resolve

- Who are the primary users, and which discovery tasks matter most?
- Which HPE products can supply an initial, representative set of approved examples?
- How should examples be captured, reviewed, contributed, and kept current?
- What taxonomy makes screens and flows easy to find across products?
- Which authentication, hosting, and access controls are required?
- What would demonstrate enough value to justify a working prototype?

## Initial exploration

1. Define the audience, problem statement, and success criteria.
2. Audit a small sample of approved HPE screens and flows.
3. Propose a taxonomy and minimum metadata model.
4. Sketch the browse, search, and flow-viewing experience.
5. Agree a narrow MVP and evaluate implementation options.

## Content safeguards

Use only authorized captures and assets. Remove customer data, credentials, personal information, and confidential operational details before upload. Private repository visibility does not replace content review or product-specific access controls.

## Pilot web app

A small proof of concept for testing whether people can find and compare examples faster. Run `npm install` and `npm run dev`.

- **Content:** 65 product examples, 33 design system examples and four flows. 26 examples come from the "Top candidates" section of the [Examples Library Planning board](https://www.figma.com/board/FoohSpgNF5QhNv5d0se2ot/Examples-Library-Planning?node-id=698-20516), across HPE GreenLake Platform, Data Services Cloud Console, HPE Private Cloud AI and OpsRamp. 16 come from the [Zerto: Relevant screens](https://www.figma.com/design/IGTUVgZo9ShciId0LhuGCz/Zerto---Relevant-screens?node-id=0-1) Figma file, with the browser frame cropped off each capture; they still show lab hostnames and private IP addresses. 7 come from the "SAMPLE" frames in the [Sales Cockpit](https://www.figma.com/design/mNCeAPPHJ2E8NtLaJlqSpM/Sales-Cockpit?node-id=251-17825) Figma file. 16 come from the [Campaign Software Screens](https://www.figma.com/design/LwobeI4gKw5dI3IRks32Ie/Campaign-Software-Screens?node-id=0-1) Figma file: 4 production screenshots (OpsRamp, HPE Morpheus Enterprise, HPE Morpheus VM Essentials and HPE GreenLake Platform) and 12 design concepts. Concepts are tagged "Concept" on their card and detail page, and are left out of the Insights and Focus areas counts; links from those pages into the gallery hide them so the numbers match. Earlier iterations of the same concepts, marketing pages and loose widgets in that file were not brought in. The screens that were brought in still show lab hostnames and private IP addresses. Images are in `public/examples`, metadata in `src/data/examples.js`. There is no database or CMS.
- **Browsing:** modelled on Mobbin, which indexes the same screens by app category, screen type, UI element and flow. The side navigation lists UI compositions (tables, card grids, filters and so on, grouped on a directory page), page types and flows. The gallery searches across title, product, area, task and UI compositions, filters by product, page type and UI composition, and sorts by page type, product or title. Each example has a detail page with its metadata and a link back to its FigJam node.
- **Design system examples:** 33 example pages. 21 are wizard screens from the "Completing a task using Wizard" page of the [Examples Library V2](https://www.figma.com/design/y0i4MmahUvJFJ6rtMumcml/Examples-Library---V2?node-id=21402-2) Figma file, which make up two flows: a four-step wizard and a six-step wizard with sub-steps, each with its failed and validation states. The other 12 are example pages. 4 come from the [Landmark Surface examples](https://www.figma.com/design/0UVnQ1aiflh2m5U0sxPKwd/Landmark-Surface-examples?node-id=2635-97614) Figma file: a dashboard, a data collection with its detailed charts on and off, and a record detail with the app shell's context pane open. 3 more record details and 2 navigation hubs come from the [Examples Library V2](https://www.figma.com/design/y0i4MmahUvJFJ6rtMumcml/branch/Dstm0NZGHd03nkduvbRPA1/Examples-Library---V2?node-id=12386-10689) Figma file, and 3 list details from the [List Details page](https://www.figma.com/design/Dstm0NZGHd03nkduvbRPA1/New-app-container-added?node-id=21626-2) of the Examples Library file. List detail is a page type that so far has design system examples only. They come from the design system as good ways to use its components and styles, not from a product. They are listed as "HPE Design System" under Products, appear in page types and UI compositions with a "Design system" tag, and are marked `Recommended`. Like concepts, they are left out of the analysis pages and focus areas, which count observed product screens only (`observed` in `src/data/examples.js`).
- **Home:** a landing page at `#/` that says what the library is and offers two paths: browse the library (`#/types`) or read the analysis (`#/insights`).
- **Wizards:** a wizard appears as one card showing its first step, and opens a single page that clicks through its screens (`#/flows/<id>`). Its steps have no cards or detail pages of their own; a step's address (`#/examples/<step id>`) opens the wizard at that step. Counts in the library pages count a wizard once; the analysis pages still count each product screen.
- **Search:** a field in the header. Enter searches the screens (`#/examples?q=`); suggestions jump straight to a page type, UI composition, product, focus area or flow.
- **Navigation:** Home, then two groups whose items sit at the same level as Home. "Analysis" holds Overview, Priorities, Usage, Coverage, Focus areas and Repaints; "Library" holds Page types, UI compositions, Products and Flows. Page types and UI compositions each open a directory page of cards. The gallery of all examples (`#/examples`) has no navigation item; it opens from the header search and from filtered links in the analysis pages. Products and Flows are collapsed parents built from the data, so new entries appear without a navigation change.
- **Analysis:** four pages over the library's own metadata, in `src/pages/Analysis.jsx`. Overview (`#/insights`) gives one headline finding per page. Priorities (`#/insights/priorities`) lists the compositions that pass three tests (used a lot, in most products, no full example), each with its screens, products and Examples Library status, and says why the others are not on the list. Usage (`#/insights/usage`) has the composition-by-product heatmap, what each page type is made of, common pairings and what sits inside a card. Coverage (`#/insights/coverage`) has three tabs: Examples Library status per composition, screens collected by product and page type, and Examples Library items not yet seen in products. Each section leads with its finding as a statement, shows one visual, and keeps tables behind a "Show the data" toggle. Concepts are not counted. Charts are in `src/pages/Charts.jsx`.
- **Focus areas:** six ranked areas for pattern work, each showing what products do today (screens from this library with a note on each), what the [Examples Library Figma file](https://www.figma.com/design/Dstm0NZGHd03nkduvbRPA1/New-app-container-added?node-id=9651-11724) already offers, the gap, and what to build. Each area has its own page (`#/focus/<id>`), split into tabs (Today, How products differ, Proposal, Next steps), with the evidence, lo-fi sketches of what to build (coded in `src/pages/Wireframes.jsx`) and recommended steps. The first two areas (collection toolbar, showing status) also have a variation view: every screen that does the job, tagged by the approach it takes, counted by product and set against the proposed approach. Those tags are in `src/data/focus.js` and were assigned by one reviewer from the screenshots. On the overview, every composition is marked covered, partly covered or missing in that file. Content is in `src/data/focus.js`; images of the Figma examples are in `public/models`. The judgements are one reviewer's reading from a sample of the Figma frames and need checking.
- **Repaints:** five product screens rebuilt with HPE Design System components and shown beside the original screenshot, one per page type: dashboard (Zerto), data collection (OpsRamp Kubernetes resources), record detail (HPE Private Cloud AI model endpoint), navigation hub (OpsRamp account details) and list detail (HPE GreenLake Platform users and user detail combined). Each is modelled on a page example in the [Examples Library Figma file](https://www.figma.com/design/Dstm0NZGHd03nkduvbRPA1/New-app-container-added?node-id=9651-11715) and lists what changed. They live in `src/repaints`, with their notes in `src/data/repaints.js`. A repaint reuses only the content visible in its screenshot: chart shapes are approximated, menus shown closed in the source have no items, and nothing has been reviewed by a product team. The side-by-side view renders the repaint at 1366px wide and scales it to fit; `#/repaints/<id>/full` shows it alone at full size.
- **Metadata:** product, area, page type, user task, UI compositions, capture type, capture date, guidance status, content review, redaction and source. Product, area, task and composition values were written while reviewing each capture and are not confirmed by product teams. Capture dates are recorded only where the board's file name included one.
- **Status of examples:** every product example is `Observed` (current practice, not a recommended pattern) with content review `Pending`.
- **Redacted:** 22 of the captures showed customer names, email addresses, named people, subscription keys, purchase order numbers or internal hostnames. Those values were replaced in the image with placeholder text, and each capture is marked on its card and detail page: 12 from HPE GreenLake Platform and HPE Private Cloud AI, the 7 Sales Cockpit frames, and 3 from the Campaign Software Screens file (a user name and photo, and device MAC addresses and serial numbers in an assistant reply). The Sales Cockpit frames held real customer records, so every customer name, user email and workspace ID was replaced using the layer positions from Figma, and the data notes at the foot of each frame were cropped off; the figures are unchanged. The originals are not in this repository.

The app uses the published Grommet, HPE theme, token and icon packages. The shell follows the application shell in the HPE Design System's [navigation example](https://github.com/grommet/hpe-design-system/tree/34282e9f2a4a3cec1e7d57d8d716a47fcb72ec08/shared/aries-core/src/stories/navigation/content) (`AppShell`, `AppHeader`, `ContextPane`, `NavigationPanel`, `LayerHeader`), adapted in `src/shell/AppShell.jsx`: the navigation runs the full height on the left, the header sits above the main area, the main area is rounded on its top-left corner, and the help button opens a context pane on the right. On small screens the navigation opens in a layer. The example's placeholder context content is replaced with one help pane. The main area sits on `background-back` and the navigation on `background-front`, so cards read as white surfaces without a border. Example and composition cards use the design system documentation's [Card template](https://github.com/grommet/hpe-design-system/tree/34282e9f2a4a3cec1e7d57d8d716a47fcb72ec08/apps/docs/src/examples/templates/Card), vendored unmodified in `src/vendor/Card` from commit `34282e9f2a4a3cec1e7d57d8d716a47fcb72ec08` (`Card.js` is saved as `Card.jsx` so Vite parses its JSX). It follows the [navigational card](https://design-system.hpe.design/components/card/navigational-card) guidance: the whole card is the action, the title is a heading and a group of cards is a list. The upstream `NavigationMenu` is not published as a standalone package, so its source is vendored unmodified from [HPE Design System](https://github.com/grommet/hpe-design-system/tree/1876d0cad214f04657764db7b48730b5f207efff/shared/aries-core/src/js/components/core/NavigationMenu), commit `1876d0cad214f04657764db7b48730b5f207efff` (Apache-2.0; license in `src/vendor/LICENSE`).

## Status

Discovery and concept exploration, with a pilot web app for testing. Product coverage, architecture, ownership, timeline, and implementation scope are not yet agreed.

## Related project

[Design to Code](https://github.com/HPE-Networking-Restricted/design-to-code): turning HPE Figma designs into working prototypes built on the HPE Design System.
