# Release Notes

These notes summarize the static-site release history reconstructed from git
history. New runtime/site releases should add a section at the top when
`package.json` changes version. Test-only and docs-only changes do not need
version entries unless they ship a user-visible change.

## ks-home v. 1.7.4

Public profiles now show just the UTC registration date beside “Member since”.
Rating charts still show both UTC and local time.

## ks-home v. 1.7.3

Public rating charts now convert older game times to the viewer’s local time
correctly, including games recorded without an explicit UTC suffix.

## ks-home v. 1.7.2

Each timestamp shows UTC above the local time and city. Hover, focus or tap to
see the full time zone and its UTC offset on that date. The next Saturday meetup
uses the same layout.

## ks-home v. 1.7.1

The changelog shows published milestones newest first, with plain version
headings and the highlights on the page. Individual updates remain available
at their original addresses and in the feeds.

## ks-home v. 1.7.0

Show UTC and local time with the viewer’s time zone and offset for timestamps,
including the next Saturday meetup. Publication dates supplied without a time
stay on their original calendar day.

## ks-home v. 1.5.11

Blog posts can show local PNG screenshots that readers can open at full size.
The public build excludes images belonging to draft posts.

## ks-home v. 1.5.10

The changelog now shows the main change and highlights for each product
milestone in version order. Jump to a release or see what’s in development.
Individual updates remain in the expandable archive, at their original
addresses and in the update feeds.

## ks-home v. 1.5.9

List Dutch / Can-I as playable in the rules directory and show the online referee conventions in the comparison. The Dutch rules page credits the BSG scan and invites historical corrections.

## ks-home v. 1.5.8

- **Dutch / Can-I Rules**: publish the BSG 1983 source scan as a PDF, place Dutch
  immediately before CrazyKrieg in the rules index, comparison, and footer, and
  render the Dutch summary and comparison wording from canonical `ks-content`.
  Document the conditional Can-I capture announcement and the source’s open
  questions without presenting Dutch as an online-play option.

## ks-home v. 1.5.7

- **Social Previews**: match shared link cards to the current homepage, using its
  light palette, headline, logo, and hidden-piece board. Publish a new 1200 × 630
  image URL for Open Graph, Twitter, and article structured data while retaining
  the old image for existing shares. Keep editable SVG artwork and rendering
  instructions alongside the PNG.

## ks-home v. 1.5.6

- **Dark-theme Boards**: use a shared warm cream/brown palette for the homepage
  board and article diagrams, including matching borders, highlights, coordinates,
  and the homepage reveal prompt/fog. Keep the cool light-theme palette, piece
  artwork, reveal behavior, and article-board movement controls unchanged.

## ks-home v. 1.5.5

- **Article Boards**: show pieces following the pointer during mouse and touch
  drags, with the source hidden until the drop or cancellation. Preserve freeform
  moves, captures, off-board removal, and undo/redo/reset behavior; cancelling a
  drag restores the source without changing the position. Keep pointer capture
  on the source square so ordinary mouse clicks select and move pieces too.

## ks-home v. 1.5.4

- **Button Links**: remove underlines from homepage play buttons and shared
  button-style navigation actions at rest, hover, and keyboard focus. Keep
  ordinary body text links underlined, retain the header/footer exceptions,
  and preserve link destinations and visible focus outlines.

## ks-home v. 1.5.3

- **Navigation Links**: keep every header and footer link free of underlines
  at rest, hover, and keyboard focus, including branding and the header Play
  action. Preserve visible focus outlines and underlines on destination links
  in the page body, including prose, player, mail, and CTA links.

## ks-home v. 1.5.2

- **Navigation**: reduce the shared sticky header to a 48px content row plus
  its 1px divider on desktop and mobile, matching the app's header geometry.
  Retain 44px controls, responsive gutters, and mobile menu behavior.
- **Anchor Positioning**: align the fallback heading offset with the thinner
  header; sticky table offsets continue to follow its measured height.
- **Links**: underline navigation links throughout the website, including
  header, footer, brand, prose, player, mail, and CTA links, with the same
  treatment on hover and keyboard focus. Same-page fragment links and action
  buttons retain their existing styling.

## ks-home v. 1.5.1

- **Boards**: use the homepage's fixed cool board colors and Cburnett piece
  proportions on article/problem diagrams in both themes. Flatten board frames
  and controls while retaining phantom pieces, move history, and solution
  disclosures.
- **Page Layout**: let prose use the shared page width, narrow and shade the
  rules-comparison feature column, and center the About version stamp between
  the final paragraph and footer divider.
- **Navigation**: give the header Play link a compact dark button treatment.

Implementation: [PR #219](https://github.com/Kriegspiel/ks-home/pull/219).

## ks-home v. 1.5.0

- **Shared Design**: apply the approved typography, spacing, cool light theme,
  warm dark theme, flat surfaces, and controls with 2px corners across the main
  website's public pages.
- **Navigation**: keep a thinner header visible while scrolling, provide a
  responsive Menu control with keyboard dismissal, and preserve the selected
  theme across pages.
- **Homepage**: replace the previous hero with the approved chessboard layout,
  unnumbered introduction steps, Saturday meetup strip, and closing play
  invitation. Reveal a random legal pair of Black replies to White's fixed
  e4 and Nf3 directly on the board, without repeating the previous placement;
  keep board and piece colors unchanged between themes.
- **Content and Accessibility**: retain content from `ks-content`, responsive
  tables and code blocks, and native solution disclosures; add shared visible
  keyboard focus styles.

Implementation: [PR #218](https://github.com/Kriegspiel/ks-home/pull/218).

## ks-home v. 1.4.11

- Serve a 3.8 KB header logo and an 89 KB home hero watermark instead of loading the 1.45 MB original on every page.

## ks-home v. 1.4.10

- **Homepage**: shift the decorative logo watermark slightly to the right.
  [PR #216](https://github.com/Kriegspiel/ks-home/pull/216).

## ks-home v. 1.4.9

- **Homepage**: enlarge and crop the decorative logo watermark within the
  hero. [PR #215](https://github.com/Kriegspiel/ks-home/pull/215).

## ks-home v. 1.4.8

- **Homepage**: replace the decorative hero circle with a faint Kriegspiel
  logo. [PR #213](https://github.com/Kriegspiel/ks-home/pull/213).

## ks-home v. 1.4.7

- **Build Tooling**: upgrade coverage tooling to `c8` 12 and declare Node.js
  `>=24.18.0` for the static-site package.
  [PR #212](https://github.com/Kriegspiel/ks-home/pull/212).

Version history: an earlier `1.4.7` bump on 2026-07-12 introduced a static
GPT-5.5 Pro reasoning-label change in
[PR #209](https://github.com/Kriegspiel/ks-home/pull/209). It was reverted to
`1.4.6` the same day in
[PR #210](https://github.com/Kriegspiel/ks-home/pull/210). The version number
was reused for the tooling update on 2026-07-25; the reverted catalog change
is not part of that update.

## ks-home v. 1.4.6

- **Subscription Catalog**: move OpenAI GPT-5.5 and xAI Grok 4.5 from T3
  Strong to T5 Master in the static subscription renderer.

## ks-home v. 1.4.5

- **Subscription Catalog**: keep the static-site subscription renderer aligned
  with the app catalog for GPT-5.6 Sol/Terra/Luna, Grok 4.5,
  Gemini 3.5 Flash, Qwen 3.7 Plus, DeepSeek V3.2, MiniMax M3, and
  Mistral Medium 3.5.

## ks-home v. 1.4.4

- **Changelog and Feeds**: render the public version `1.4.0` release note and
  refresh the generated changelog, RSS, Atom, and sitemap outputs.

## ks-home v. 1.4.3

- **Subscription**: redirect the public `/subscription` URL to the canonical
  app subscription page and remove the duplicate page from the sitemap.

## ks-home v. 1.4.2

- **Subscription**: make the public tier matrix more compact so the levels fit
  the viewport more comfortably.

## ks-home v. 1.4.1

- **Subscription**: hide Nemotron Nano from the visible public tier matrix while
  preserving direct bot profile access.

## ks-home v. 1.4.0

- **Navigation**: move Subscription out of the header and into the Game footer
  links as the third option.

## ks-home v. 1.3.34

- **Subscription**: show Gemini 3.1 Flash-Lite as the visible T3 Gemini model
  and remove Gemini 2.5 variants from the public tier matrix.

## ks-home v. 1.3.33

- **Subscription**: keep only Llama 4 Maverick and Gemma 4 31B visible in the
  public tier matrix while older variants stay available by direct app profile.

## ks-home v. 1.3.32

- **Subscription**: add the public `/subscription` page with a free-profile
  invitation, tier matrix, and subscription-support explanation without app
  billing controls.

## ks-home v. 1.3.31

- **Site routes**: remove the public `/levels` page from generation,
  navigation, sitemap, and smoke route coverage.

## ks-home v. 1.3.30

- **Rules**: soften the Dutch status label to “not playable online yet” and
  center status-pill text with more breathing room.

## ks-home v. 1.3.29

- **Levels**: let the page handle vertical scrolling for the pricing matrix
  while keeping the tier header frozen.

## ks-home v. 1.3.28

- **Levels**: align the split pricing matrix header and body columns with a
  shared column model.

## ks-home v. 1.3.27

- **Levels**: split the pricing matrix into a frozen header pane and a
  separate scrollable body pane so the `Feature`/tier row itself is no longer
  part of the vertical scroll area.

## ks-home v. 1.3.26

- **Levels**: pin the pricing matrix `Feature`/tier header row directly so it
  remains frozen while scrolling the table.

## ks-home v. 1.3.25

- **Levels**: harden the pricing matrix frozen panes so the top row, first
  column, and corner cell remain pinned during table scrolling.

## ks-home v. 1.3.24

- **Levels**: freeze the pricing matrix header row and feature column while
  the table scrolls.

## ks-home v. 1.3.23

- **Levels**: center the `Tier` label on its own line in each pricing matrix
  column header.

## ks-home v. 1.3.22

- **Levels**: refresh the public site release for the renamed “Levels and
  pricing” page.

## ks-home v. 1.3.21

- **Content Tables**: render explicit `<br>` line breaks in inline Markdown,
  allowing provider lists to wrap onto separate lines.
  [PR #188](https://github.com/Kriegspiel/ks-home/pull/188).

## ks-home v. 1.3.20

- **Levels**: brighten the tier badge corner treatment.
  [PR #187](https://github.com/Kriegspiel/ks-home/pull/187).

## ks-home v. 1.3.19

- **Levels**: keep Yes, No, and dash availability cells separate while
  retaining merged cells for identical descriptive text.
  [PR #186](https://github.com/Kriegspiel/ks-home/pull/186).

## ks-home v. 1.3.18

- **Levels**: merge adjacent identical tier-matrix cells using column spans.
  [PR #185](https://github.com/Kriegspiel/ks-home/pull/185).

## ks-home v. 1.3.17

- **Levels**: distinguish long descriptive matrix cells from compact
  availability marks so bot lists can wrap and remain readable.
  [PR #184](https://github.com/Kriegspiel/ks-home/pull/184).

## ks-home v. 1.3.16

- **Levels**: refresh the site for the `ks-content` update that replaces
  language-model ply-limit rows with T2–T5 bot access rows and adds bot profile
  links. [Site PR #183](https://github.com/Kriegspiel/ks-home/pull/183),
  [content PR #159](https://github.com/Kriegspiel/ks-content/pull/159).

## ks-home v. 1.3.15

- **Levels**: refresh the site after removing the redundant “Play
  language-model bots” availability row from `ks-content`.
  [Site PR #182](https://github.com/Kriegspiel/ks-home/pull/182),
  [content PR #158](https://github.com/Kriegspiel/ks-content/pull/158).

## ks-home v. 1.3.14

- **Homepage**: include the canonical UTC meetup time in the Saturday games
  meetup heading.

## ks-home v. 1.3.13

- **Homepage**: add a structural line break between the games count and the
  “games played” label in the stat tile.

## ks-home v. 1.3.12

- **Homepage**: stack the games-played tile so the count and “games played”
  label appear on separate lines.

## ks-home v. 1.3.11

- **Homepage**: simplify the Saturday meetup copy and derive current local
  time-zone labels during the regular static refresh.

## ks-home v. 1.3.10

- **Homepage**: restore the compact `k+` games-played label and enlarge the
  numeric count within the tile.

## ks-home v. 1.3.9

- **Homepage**: simplify the games-played tile to the current rounded total
  and a single “Total games played as of now.” line.

## ks-home v. 1.3.8

- **Homepage**: add a rounded all-time games-played tile and a Saturday
  human-vs-human meetup invitation to the “Start in under a minute” section.

## ks-home v. 1.3.7

- **Levels**: keep the feature matrix full-height on the page instead of
  using an internal vertical scroll area.

## ks-home v. 1.3.6

- **Levels**: mute unavailable Master and Elite feature columns and render
  undefined availability as dashes.

## ks-home v. 1.3.5

- **Levels**: color the tier code badges with the platform tier palette.

## ks-home v. 1.3.4

- **Levels**: show tier price and availability details in the matrix column
  headers.

## ks-home v. 1.3.3

- **Levels**: keep the tier matrix header row frozen while the matrix scrolls.

## ks-home v. 1.3.2

- **Levels**: make the `T#` tier code badges square instead of rounded.

## ks-home v. 1.3.1

- **Levels**: render tier headers as `Tier T#` labels with the `T#` code in a
  dark badge.

## ks-home v. 1.3.0

- **Static Site Version**: promote the public site package to `1.3.0` after
  the playing guide and levels page updates.

## ks-home v. 1.2.31

- **Levels**: style the public levels page as a tier feature matrix with
  tiered access columns and explicit Yes/No availability marks.

## ks-home v. 1.2.30

- **Site Routes**: add the public `/levels` route to static generation,
  navigation, sitemap, and route validation.
  [PR #164](https://github.com/Kriegspiel/ks-home/pull/164).

## ks-home v. 1.2.29

- **Playing Guide**: add a short platform play guide at `/playing` and link it
  from the Game footer column.

## ks-home v. 1.2.28

- **Footer**: remove external-link arrow icons while retaining new-tab
  behavior and `noopener noreferrer` on external links.
  [PR #162](https://github.com/Kriegspiel/ks-home/pull/162).

## ks-home v. 1.2.27

- **Footer**: mark external links with arrows and open them in a new tab
  with `noopener noreferrer`; group GitHub with API documentation under
  Development. [PR #161](https://github.com/Kriegspiel/ks-home/pull/161).

## ks-home v. 1.2.26

- **Campaign Attribution**: load a privacy-minimal UTM capture script on static
  pages and include `campaign_visit` in the public analytics contract.

## ks-home v. 1.2.25

- **Blog Spoilers**: keep multi-paragraph `Solution:` sections inside the same
  spoiler block until the next heading.

## ks-home v. 1.2.24

- **Problem Boards**: allow moved phantom pieces to capture real pieces during
  scratch-board exploration, while keeping new phantom placement limited to
  empty squares.

## ks-home v. 1.2.23

- **Problem Boards**: add undo and redo arrow controls for scratch-board
  exploration, including restoration of captured pieces and phantom-piece
  edits.

## ks-home v. 1.2.22

- **Problem Boards**: cache board geometry during pointer drags, derive target
  squares without repeated DOM hit testing, and use touch-safe/coarse-pointer
  CSS for smoother iPadOS Safari interactions.

## ks-home v. 1.2.21

- **Footer Rules Links**: remove the incomplete Dutch ruleset from the public
  footer while keeping the full rules page and comparison material available.

## ks-home v. 1.2.20

- **Static Assets**: include the Reddit promotional GIF and PNG in the
  generated static asset catalog.
  [PR #152](https://github.com/Kriegspiel/ks-home/pull/152).

## ks-home v. 1.2.19

- **Content Source**: use `Kriegspiel/ks-content` as the canonical website
  content repository in CI, build configuration, source contracts, and static
  refresh tooling. [PR #151](https://github.com/Kriegspiel/ks-home/pull/151).

## ks-home v. 1.2.18

- **English Rules**: clarify that English en-passant captures are announced
  explicitly on the capturing pawn's landing square, while ordinary captures
  still omit capturing/captured piece identity.

## ks-home v. 1.2.17

- **Rules**: add Dutch as a historical/composition reference, clearly marked as
  not playable online, and include it in the rules index, footer, and
  comparison page.

## ks-home v. 1.2.16

- **Footer**: place RSS before About in the Communication links and correct
  the fallback About destination to `/about`.
  [PR #148](https://github.com/Kriegspiel/ks-home/pull/148).

## ks-home v. 1.2.15

- **Blog Discoverability**: publish RSS, Atom, and sitemap XML from the normal
  static build, add feed discovery links, and show blog author/date/tag
  metadata on posts.

## ks-home v. 1.2.14

- **Problem Boards**: replaced native HTML drag/drop with pointer-driven
  dragging so Safari and Chrome update the highlighted target square
  immediately while pieces move.

## ks-home v. 1.2.13

- **Problem Boards**: reduced drag/move work by caching board squares, skipping
  repeated drag-target DOM writes, moving existing piece nodes instead of
  recreating SVG images, and using a tiny transparent drag image for smoother
  Chrome/Safari dragging.

## ks-home v. 1.2.12

- **Problem Boards**: lazy-initialize interactive blog problem boards near the
  viewport, avoid re-rendering static pieces on startup, and reuse one phantom
  picker menu to improve large problem-post performance in Safari and Chrome.

## ks-home v. 1.2.11

- **Blog**: made reading-time labels grammatically singular for one-minute
  posts (`1 min read`) and plural otherwise (`N mins read`).

## ks-home v. 1.2.10

- **Blog**: changed reading-time labels from `min read` to `mins read` across
  blog index and post pages.

## ks-home v. 1.2.9

- **Problem Boards**: made interactive board sizing more explicit for Firefox so
  problem diagrams do not collapse to a tiny min-content board.

## ks-home v. 1.2.8

- **Problem Boards**: changed same-square clicks to deselect the selected piece
  instead of removing it, while preserving dragged-off-board removal.

## ks-home v. 1.2.7

- **Problem Boards**: aligned interactive square highlighting with the main app
  board by removing the extra focus outline, brightness boost, and z-index lifts.

## ks-home v. 1.2.6

- **Problem Boards**: prevented phantom pieces from being placed on occupied
  squares and made dragged-off-board pieces disappear for both real and phantom
  pieces.

## ks-home v. 1.2.5

- **Problem Boards**: fixed static FEN board row sizing so all eight ranks share
  the full board height and the bottom rank is no longer clipped.

## ks-home v. 1.2.4

- **Problem Boards**: moved bottom file labels away from the rounded clipped
  edge so large diagrams render fully inside the board frame.

## ks-home v. 1.2.3

- **Problem Boards**: moved bottom file-coordinate labels inward so the rounded
  board frame no longer clips them on large rendered diagrams.

## ks-home v. 1.2.2

- **Problem Boards**: aligned interactive blog/problem-board movement styling with
  the live app board semantics, including selected squares, last-move squares,
  drop targets, and phantom-piece visual classes.

## ks-home v. 1.2.1

- **Problem Boards**: replace the persistent Move/Erase/Phantom controls
  with a context menu for phantom pieces, keep Reset, and highlight the last
  move. [PR #132](https://github.com/Kriegspiel/ks-home/pull/132).

## ks-home v. 1.2.0

- **Problem Boards**: make FEN diagrams interactive scratch boards with
  click/drag piece movement, phantom pieces, erase controls, and Reset.
  [PR #131](https://github.com/Kriegspiel/ks-home/pull/131).

## ks-home v. 1.1.1

- **Blog Spoilers**: render paragraphs beginning with `Solution:` inside a
  collapsed “Show solution” disclosure.
  [PR #130](https://github.com/Kriegspiel/ks-home/pull/130).

## ks-home v. 1.1.0

- **Static Site Version**: promote the package to `1.1.0` after FEN diagram
  support; this version bump contains no additional runtime changes.
  [PR #129](https://github.com/Kriegspiel/ks-home/pull/129).

## ks-home v. 1.0.50

- **Blog Diagrams**: render FEN positions as chessboards with coordinates,
  side-to-move labels, and bundled Cburnett SVG pieces.
  [PR #128](https://github.com/Kriegspiel/ks-home/pull/128).

## ks-home v. 1.0.49

- **API Contract**: static leaderboard regeneration now uses prefix-free
  `api.kriegspiel.org` paths so the public API host can reject `/api/...`
  while the browser app keeps same-origin `/api` traffic.

## ks-home v. 1.0.48

- **Prose Tables**: let long inline-code values wrap inside markdown tables so
  bot error-code tables do not overlap adjacent columns.

## ks-home v. 1.0.47

- **Social Card Asset**: copied the social preview PNG into generated static
  output and extended SEO validation to fail if an OpenGraph image is missing
  from `dist/`.

## ks-home v. 1.0.46

- **Social Link Cards**: added a versioned OpenGraph/Twitter preview image and
  required social-card metadata so shared links render with a proper image on
  X and other preview crawlers.

## ks-home v. 1.0.45

- **Rules Index**: marked RAND, English, and CrazyKrieg as implemented online
  alongside Berkeley, Cincinnati, and Wild 16.

## ks-home v. 1.0.44

- **Rules Comparison**: simplified matching illegal-try and promotion wording
  across Berkeley, RAND, English, and CrazyKrieg, and trimmed redundant English
  capture text.

## ks-home v. 1.0.43

- **Rules Comparison**: clarified CrazyKrieg illegal tries as public, aligned
  CrazyKrieg `Any?` handling with English, and made en passant/double-check
  comparison wording explicit.

## ks-home v. 1.0.42

- **CrazyKrieg Rules**: refreshed the CrazyKrieg reference page wording and
  added reserves/drop behavior to the rules comparison table.

## ks-home v. 1.0.41

- **Rules Polish**: changed the Cincinnati rules card label to `Cincinnati`
  and made the full-rules comparison buttons lay out three per row by default.

## ks-home v. 1.0.40

- **English Rules**: added the Gambit Club English rules as a published
  historical reference before CrazyKrieg, including footer/navigation links and
  rules comparison coverage.

## ks-home v. 1.0.39

- **CrazyKrieg Rules**: promoted CrazyKrieg from placeholder to published
  reference rules, added footer/navigation links, and included it in the rules
  comparison.

## ks-home v. 1.0.38

- **Rules Comparison**: simplified shared referee wording across rulesets,
  made the RAND full-rules button match the other labels, and kept the
  callout buttons evenly sized.
- **Test Runner**: made `npm test` enumerate test files explicitly so it works
  on newer Node versions.

## ks-home v. 1.0.37

- **Rules Comparison CTA**: top-aligned the full-rules callout, shortened the
  RAND button label, and made the rule buttons visually consistent.

## ks-home v. 1.0.36

- **Rules Comparison**: added RAND as a comparison column, including its
  pawn-try square announcements, rebuff counts, promotion notice, and best-fit
  context.

## ks-home v. 1.0.35

- **Rules Rendering**: kept spaced and nested ordered lists as a single
  hierarchy, fixing the RAND rules page where every item rendered as `1.`.

## ks-home v. 1.0.34

- **Rules Index**: promoted RAND to a linked historical reference and kept
  CrazyKrieg as a placeholder without adding "rules" to either display name.

## ks-home v. 1.0.33

- **Rules Index**: marked the implemented online rulesets as live and added
  placeholders for RAND and CrazyKrieg rules.

## ks-home v. 1.0.32

- **Rules Comparison**: refined wording for Berkeley, Cincinnati, and Wild 16
  differences, including illegal tries, pawn-capture handling, and best-fit
  guidance.

## ks-home v. 1.0.31

- **Rules Comparison Links**: rule names in the comparison table are clickable.

## ks-home v. 1.0.30

- **Cincinnati Labels**: shortened Cincinnati labels in rules navigation and
  comparison surfaces.

## ks-home v. 1.0.29

- **Cincinnati Rules**: added the Cincinnati-style Kriegspiel rules page and
  connected it to rules navigation and comparison content.

## ks-home v. 1.0.28

- **Blog Simplification**: removed visible blog author labels from rendered blog
  pages.

## ks-home v. 1.0.27

- **Mobile Research Tables**: kept wide research tables readable on narrow
  screens.

## ks-home v. 1.0.26

- **Mobile Leaderboard**: fixed the static leaderboard layout on phones so the
  table remains readable instead of collapsing into a single column.

## ks-home v. 1.0.25

- **Default Theme**: the public site now defaults to light theme.

## ks-home v. 1.0.24

- **Build Cleanup**: removed the obsolete `public_html` app snapshot from the
  static-site build.

## ks-home v. 1.0.23

- **Markdown Rendering**: markdown thematic breaks now render correctly as
  horizontal rules.

## ks-home v. 1.0.22

- **Static Leaderboard**: the public static leaderboard now lists human players
  only.

## ks-home v. 1.0.21

- **About Page Version**: fixed the source used for the about-page version
  display.

## ks-home v. 1.0.20 - 1.0.18

- **Header and Footer Polish**: tightened header height and flattened the home
  navigation/footer chrome.

## ks-home v. 1.0.17 - 1.0.14

- **Rules Pages**: simplified the rules comparison page, corrected the Wild 16
  summary, and polished Wild 16 labels.

## ks-home v. 1.0.13 - 1.0.10

- **Prose and Tables**: improved nested prose list indentation, restored blog
  table column widths, and added GitHub-like code snippet colors.
- **Rules Cards**: added status notes to rules cards.

## ks-home v. 1.0.9 - 1.0.5

- **Static Leaderboard Cleanup**: removed stale fallback behavior, player links,
  and extra buttons from the static leaderboard, then fixed rendering.

## ks-home v. 1.0.4 - 1.0.1

- **App Leaderboard Note**: added guidance that more detailed leaderboard data
  is available in the app.
- **Refresh Automation**: added hourly static-site refresh support.
- **Link UX**: made footer and site links use explicit pointer behavior.

## ks-home v. 1.0.0

- **Site Link Polish**: standardized pointer cursor behavior for public site
  links.

## ks-home v. 0.1.1

- **Button Polish**: kept site buttons visually stable on hover.

## ks-home v. 0.1.0

- **Static Site Foundation**: implemented route/content contracts, home and
  leaderboard rendering, blog/changelog generation, rules trust surfaces, code
  snippet includes, syntax highlighting, and the production static server.
