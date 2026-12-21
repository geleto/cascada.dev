# Cascada and Casai websites

One Eleventy project builds independent static websites for `cascada.dev` and
`casai.run`. They share layouts, components, Markdown rendering, browser code,
and development, documentation, test, and publishing scripts. Content and
branding belong to each site. There is one package.json and one lockfile; no
workspace packages or separately versioned design library are needed.

## Structure

```text
sites.json                      # Site registry: ports, SFTP prefixes, docs sources
.env.example                    # Shared template; copy into a site directory
sites/
  cascada.dev/
    .env                        # Local publishing settings (Git-ignored)
    _data/site.json             # Name, URL, menus, metadata, blog settings
    pages/                      # Homepage and regular pages
    posts/                      # Blog posts
    public/                     # logo.svg, brand.css, images
    docs/source/                # Saved imported Markdown and provenance
    docs/generated/             # Saved reference HTML and sidebar indexes
  casai.run/
    .env                        # Local publishing settings (Git-ignored)
    _data/site.json
    pages/
    public/
shared/
  _includes/                    # Layouts, header/footer, blog/feed/sitemap/404
  public/                       # Shared CSS, browser JavaScript and demos
  examples/                     # Code examples shared by both homepages
  data/                         # Shared page and post defaults
scripts/                        # Common build, dev, docs, and SFTP tooling
tests/
docs/licenses/
dist/
  cascada.dev/                   # Deploy this directory to cascada.dev
  casai.run/                     # Deploy this directory to casai.run
```

Cascada retains its existing public URLs. Casai introduces AI orchestration,
reusable components, concurrency and streaming, using burgundy (`#7d1040`) for its header
and navy (`#1c3350`) for the Why Casai section and footer. Its component list reads the
canonical matrix summaries and status notices in a simplified example explorer.
Both homepages render the same
headphones examples from `shared/examples/` and use the shared animated demo.
The `codeExample` shortcode renders example files at build time, preserving
literal Cascada Template syntax. The homepage Markdown opts into Nunjucks for
these inserts; other Markdown keeps template evaluation disabled.

For a standalone homepage example, add a source file to `shared/examples/`
and reference it with `codeExample` in the homepage Markdown. Run
`npm run examples:check` with a sibling `../casai` checkout and its dependencies
installed. This optional command uses Casai's TypeScript compiler to check all
homepage TypeScript files against its current source without emitting files
or calling providers. Declarations in `tests/examples/` supply the application
helpers used by the page summary and headphones examples.

The Casai homepage uses the canonical `simple` matrix profile; the unified
documentation uses `full`. Profiles live in Casai's `docs/matrix/profiles.js` and
arrive through `matrix:sync`, so both views share examples and selection rules.
The homepage shows Config first, followed by component buttons in the same
responsive grid as the full reference, with short descriptions and examples for the selection.
Customization starts collapsed. Advanced choices and experimental SDK notices
stay in the full reference; development notices remain visible on the homepage.
Its separate browser entry excludes the full API-reference snapshot. Rendering,
syntax highlighting, copy and download behavior are shared between both views.

Casai's `/documentation/` remains the resource hub. `/documentation/reference/`
combines the short introduction, matrix and all workflow chapters. Author the
chapters only in `../casai/docs/matrix/documentation.md`, then run `matrix:sync`.
The existing snapshot verification covers that file alongside the reference.
Stable `guide-` HTML anchors work both on GitHub and in the shared renderer.
Direct component URLs reuse the same physical page as the entry URL, which
contains the chapters statically. The browser selects the requested API form.

Casai blog articles are authored in `../casai/docs/matrix/articles/`, with their
metadata in `index.json`, so their code stays covered by Casai's example checks.
`matrix:sync` imports them alongside the reference. The website publishes them
through the shared post layout, blog, feed and sitemap. A compact article list
appears immediately after the matrix on entry and component pages. Keep core
rules and stable anchors in the chapters when moving an extended walkthrough.

The build generates `/documentation/reference/documentation.md` from the
introduction, chapters and all canonical API forms. Identical reference
contracts and examples appear once with their applicable forms. `/all/`
renders that exact Markdown as HTML, without requiring JavaScript. Both are
linked in initial HTML. Component URLs select views of one shared interactive
page, whose canonical URL is `/documentation/reference/`; no user-agent
detection redirects crawlers. The tracked `sites/casai.run/redirects.htaccess`
preserves the old `/documentation/quick-reference/` prefix for every visitor.

## Development and building

Use Node.js 18.20.4 or newer. Run `npm ci` once. Commands accept an optional website
name after `--`; omitting it selects all registered websites.

| Command | Result |
| --- | --- |
| `npm run dev` | Serve Cascada on http://localhost:3000 and Casai on http://localhost:3001 |
| `npm run dev -- casai.run` | Serve only Casai on port 3001 |
| `npm run build` | Build both sites into separate `dist/<website>/` folders |
| `npm run build -- cascada.dev` | Clean and build only Cascada's output |
| `npm test` | Build both and run content, rendering, isolation, and publishing checks |

`npm start` is an alias for `npm run dev`. Each dev server watches its site's
content and assets plus the shared code. Changes to shared layouts affect both
sites. Restart development servers after changing registry settings such as
ports or documentation sources. An occupied port produces an error instead of
silently serving a different site at the expected URL. Ctrl+C stops the servers.

Production builds remove stale files only from the selected site's output.
Do not run a production build or publish command for a site while its dev server
is writing that same output directory. Use a separate checkout if necessary.
No server-side runtime is needed on the host.

## Publishing to OVHcloud

```sh
npm run publish -- cascada.dev --dry-run
npm run publish -- casai.run --check
npm run publish -- cascada.dev
npm run publish
```

The final command builds and publishes **all registered sites**. A named command
builds and publishes only that site. Only the contents of `dist/<website>/` are
uploaded to that site's configured target. Never upload the parent `dist/`.
Publishing does not refresh imported documentation.

Keep one shared template at the root: `.env.example`. Copy it into each site's
directory as `.env`, then fill in that site's hosting account and destination:

```powershell
Copy-Item .env.example sites/cascada.dev/.env
Copy-Item .env.example sites/casai.run/.env
```

Copy only for a site that does not already have a configured `.env`. The former
root `.env` has moved to `sites/cascada.dev/.env`; its existing settings are
preserved. A root `.env` is no longer loaded.

Each file uses the same unprefixed keys: `OVH_SFTP_HOST`, `OVH_SFTP_PORT`,
`OVH_SFTP_USER`, `OVH_SFTP_PASSWORD`, and `OVH_SFTP_REMOTE_DIR`.
Publishing always uses SFTP with SSH encryption; the port defaults to 22.
SFTP access must be enabled for the hosting user in OVHcloud.
Use the actual site root folder from OVHcloud's My sites / Multisite settings,
relative to the SFTP account's home directory. Both sites use `www` under their
own accounts. Fill in all required values even when sites share a hosting account.

Publishing one site loads only `sites/<website>/.env`. Publishing all parses each
file independently; settings never carry over to another site. Actual `.env`
files are Git-ignored and excluded from website builds. Only the root template
is committed; it contains no credentials.

For shell/CI overrides, use the site's `envPrefix` from `sites.json`, such as
`CASAI_OVH_SFTP_PASSWORD` or `CASCADA_OVH_SFTP_REMOTE_DIR`. These take precedence
over the matching site's file. Unprefixed shell variables are not shared
publishing defaults. CI may supply all required prefixed variables without a
local `.env` file.

- `--dry-run` validates configuration and builds/inspects the selected outputs,
  showing the same asset, page and routing-file phases used for uploads,
  without connecting.
- `--check` also checks the SFTP login and existing target directory, without
  uploading or changing remote files.
- Without either flag, matching remote files are overwritten. Other remote files
  remain; removed or renamed pages may need separate server cleanup.

Every selected site's configuration and build is validated before the first
connection. Overlapping configured destinations on the same SFTP account are
rejected. Uploads are sequential, not transactional: if a later upload fails,
an earlier site may already be published. Correct the failure and rerun that
site's command.

File transfers and remote-file reads retry transient SFTP failures up to three
times, waiting 1, 2 and 4 seconds. Upload retries resume at the failed file and
recheck remote paths, including directories that may already have been created.
Dropped connections reconnect with the same verified SSH host key and destination.
The SFTP library labels a generic mkdir failure as `permission denied`; this
ambiguous error is retried too. Explicit permission failures, authentication
failures and unsafe paths stop immediately. Persistent failures report the file,
attempt count and publish phase; check hosting permissions and disk/file quotas
if a generic server failure keeps occurring. Retries do not change permissions
or delete remote files. Routing-file writes are not automatically retried because
an uncertain write needs the routing baseline checked again.

Uploads send supporting assets first (including versioned chapter HTML),
pages and navigation second, and the root `.htaccess` last. Earlier failures
prevent routing activation. This ordering is not an atomic site replacement;
version coupled assets and keep older pages compatible during a release.

Before uploading, and again before the final phase, the publisher reads the
remote `.htaccess`. It may create an absent file, retain identical bytes or
update a file matching its last successful baseline. Unknown changes stop the
publish. Baselines are scoped to host, port, account and resolved destination
in `.cache/publish-config/`; they contain no passwords. On a first publish or
after an external edit, fetch and inspect the remote rules, merge what must
remain into `redirects.htaccess`, and supply `--reviewed-config-sha256 HASH`
for that reviewed remote file. Losing local state does not silently approve
overwriting an unknown remote configuration.

Each Casai publish verifies the legacy 301 status, Location, query preservation,
new destinations and complete downloads. Run `node scripts/verify-reference.mjs`
to repeat those public checks independently. Browser acceptance additionally
covers fragments and Back/Forward navigation. Old remote pages are retained;
HTTP 200 from an old URL is a verification failure, not proof of a working move.
Publish the new destinations and redirect before publicly releasing the Casai
README changes that link to them. No remote cleanup is part of this migration.

SFTP remembers the SSH host key on the first successful connection in the
Git-ignored `.cache/sftp-host-keys/` directory and rejects subsequent key changes.
This is trust on first use. For a fingerprint verified through a trusted source,
set `OVH_SFTP_HOST_KEY_SHA256=SHA256:...` (or the site-prefixed shell/CI override)
to enforce that key from the first connection. Verify a host key change with the
provider before updating the saved fingerprint; it is never silently replaced.

Target directories must already exist and must not
resolve to the account root. `.env` files, Git/dependency directories, and symbolic
links in build output are rejected before uploading. See
[OVHcloud's root folder guide](https://docs.ovhcloud.com/en/guides/web-cloud/web-hosting/diagnostic-index-of).

## Branding, menus, and shared design

Edit `sites/<website>/_data/site.json` to change the name, canonical URL,
description, author, header and footer navigation, GitHub link, optional upcoming
navigation labels. Set `blog` to true to generate the
shared blog and Atom feed; `blogDescription` supplies the blog introduction.
A site without a blog has no blog/feed links or output. Sitemaps and feeds contain
only the current site's content and canonical domain.

Put each site's public assets in `sites/<website>/public/`. They are copied to
that site's root, so its logo is always `/logo.svg` and its layout overrides `/brand.css`.
Shared styles retain stable URLs such as `/colors.css` and `/styles.css`. The shared
browser entry in `shared/public/main.js` and its syntax-highlighting dependency are
bundled into `/assets/main-<hash>.js`. Pages use that versioned URL so cached clients
refresh it after a change, and static hosting never needs to serve an imported
`.mjs` file with a JavaScript MIME type for navigation to work. Keep site-specific
asset filenames separate from files in `shared/public/`.

**Edit `shared/public/colors.css` to change colors for both sites.** It contains
the shared palette, Casai's brand overrides, reference badges/notices, and the
workflow demo palette. Both sites and the standalone demo load it directly.
The `:root` block supplies shared defaults; `:root[data-site="casai.run"]`
overrides Casai's brand colors, and `:root[data-demo="headphones-workflow"]`
contains the demo colors. Each page gets its `data-site` from `sites.json`.
Use semantic variables such as `--brand` (header), `--accent` (links/controls),
`--brand-deep` (footer/feature sections), and `--on-brand` (text on brand backgrounds).
`light-dark(light, dark)` supplies each theme's values. The browser toolbar color
follows the resolved header background automatically.

`brand.css` loads after the shared styles for site-specific layout rules. Keep
color values and derived color mixes in `colors.css`; other styles reference its
variables instead of defining palettes of their own.

The header, footer, mobile menu, sticky shrinking header, appearance controls,
code highlighting/copy buttons, article styles, and documentation sidebar remain
shared. The footer offers Light, Dark, and Auto; Auto follows the system. Set a
unique `themeStorageKey` per site to identify each brand?s saved appearance preference. Local preview ports also
keep separate storage because they have different origins. Cascada's
existing `cascada-theme` preference is preserved.

Both logos use `fill="currentColor"`, so inline SVGs follow the CSS `color` of
their parent (or a `color` set directly on the SVG). The shared `.brand-mark`
masks `/logo.svg` with the current text color; for example,
`.brand-mark { color: var(--accent); }` recolors it without editing the asset. A regular
`<img src="/logo.svg" width="32" height="32" alt="Casai">` can also be used,
but an external SVG does not inherit the page's color. Keep an accessible name
for a standalone logo and hide decorative marks beside equivalent text.

## Pages and posts

Each site's `pages/pages.11tydata.js` imports the shared page defaults. Create
`sites/<website>/pages/getting-started.md`:

```markdown
---
title: Getting started
description: A short description for search and sharing.
---
Write the page in Markdown, starting sections with ##.
```

It becomes `/getting-started/`. Nested paths work too: `pages/guides/setup.md`
becomes `/guides/setup/`. Use `permalink: /another-url/` to override the URL.
Add menu links in that site's `_data/site.json`; page creation does not add one.

For a blog, set `blog: true` and create `posts/posts.11tydata.js` containing:

```js
module.exports = require('../../../shared/data/posts.cjs');
```

Then create `sites/<website>/posts/my-post.md`:

```markdown
---
title: My post
date: '2026-10-24'
description: A short description for search, social sharing, and the feed.
tags: [example]
---
Write the article in Markdown. The layout supplies its title, date, and author.
```

Posts appear at `/posts/my-post/`, in `/blog/`, and in `/feed.xml`, newest first.
The listing generates an excerpt from the body. There are no automatic header
images; insert images explicitly in the article. Regular pages never enter the
blog or feed. Shared endpoint templates use
[Eleventy's virtual templates](https://www.11ty.dev/docs/virtual-templates/), so
new sites do not need copies of blog/feed/sitemap/robots/404 files.

Markdown supports embedded HTML and attributes. Keep blank lines around HTML
wrappers. `{#stable-title}` sets a heading ID; `{.lead}` after a paragraph adds a
class. Fenced code accepts attributes such as
`cascada {tabindex="0" aria-label="Greeting example"}`. Focus/label attributes go
on `<pre>`; IDs/data attributes go on `<code>`. HTML and Markdown are not processed
as Nunjucks, so `{{ ... }}` and `{% ... %}` examples remain literal. Explicit
`.njk` templates and layouts use Nunjucks normally.

Cascada's homepage retains its Markdown/HTML sections, interactive tabs, and
embedded `public/demos/headphones-workflow.html` animations. Its four migrated
posts retain their original URLs. The AI-development and Semachunk posts remain
excluded. The About page still encodes the public email username/domain
separately in Base64 for `main.js` to decode; this discourages basic harvesting,
but is not secret storage. Without JavaScript its contact sentence links to
LinkedIn.

## Imported documentation

Documentation tooling is shared; configuration and saved source/generated
files belong to each site. Cascada imports the script and template references
from the sibling Cascada checkout. Casai's component matrix uses the separate
package synchronization described below; its guides still link upstream.

```sh
npm run docs:update
npm run docs:update -- cascada.dev --source C:\Projects\cascada
npm run docs:generate -- cascada.dev
```

With no site name, these commands process all sites that have `documentation`
configured in `sites.json`. Selecting a site without a profile gives an error.
`--source` overrides the checkout for one selected profile and is valid only for
`docs:update`.

The profile defines the default checkout (relative to this project), GitHub
repository, source directory, named documents with file paths/public URLs, and
optional legacy URL aliases. Refresh reads the checkout's current files,
including local edits, without pulling or modifying that repository. It saves
Markdown in `sites/<website>/docs/source/`, normalizes em dashes to hyphens, and
records the source commit, modified state, and SHA-256 hashes with LF line
endings in `source.json`. Both commands render HTML and H2/H3 indexes in
`docs/generated/` and rebuild only the affected sites locally. They do not
publish. Commit both source and generated documentation when refreshing.

Ordinary builds/dev/publish use the saved fragments and never refresh upstream
content. The `documentation` shortcode selects only fragments from the current
site's profile. See Cascada's `pages/cascada-script.njk` and
`pages/cascada-template.njk` for reference pages using `layouts/docs.njk` and the
shared sidebar. Markdown downloads are emitted at each document URL followed
by `README.md`.

The Markdown renderer is shared with regular pages and posts. Links among
configured documents resolve locally; other relative source links point to the
recorded GitHub commit. The sidebar contains static HTML and uses JavaScript to
highlight the current section without moving keyboard focus. The index builder
and legacy heading IDs are adapted from Cascada's `scripts/docs-gen.js`;
licenses remain in `docs/licenses/`.

## Casai component reference

Open `/documentation/reference/` on Casai. A two-column component picker
sits above compact filters in the left column; the whole page scrolls together.
The reader title shows the full `Component.modifiers({...})` call, followed
by its description and compact Input and Return rows. Each row keeps its summary
beside the label and expands only when more information is available. The input
summary follows the selected source mode; the return summary follows the selected
component variant. The file-loading checkbox comes before source toggles, then
Behavior and other example choices. Text selects direct input where supported;
intrinsic single-mode sources have no
redundant selector. All choices and transitions come from the matrix's control
API. The catalog's `kind` excludes concepts such as Context from the picker while
preserving their reference pages and shared notes.
Group titles use native fieldset legends in the border, with the file-loading
checkbox beside the source title. The groups share the surrounding background.

The right-hand tabs share that selection: **Example** retains every source file
with accessible copy/download icons; **Config** starts with the main input property
and context, followed by required settings, applicable configuration and methods.
**Source modes** has its own tab when the component supports sources.
**Return** appears only when the selected result has documented fields;
simple return values remain in the info panel. Availability follows the result
data, not a hardcoded component list. Keyboard navigation and URL restoration use
the available tabs. A search icon opens a case-insensitive property-name filter;
descriptions and types do not match, and unrelated overview blocks hide while searching.
Property previews expand to show additional information; only documented defaults
are displayed. **Notes** holds conceptual guidance. The Input and Return rows link
to these details without duplicating the full property lists in the info panel.
The picker remains two columns on small screens, above the reader. Without
JavaScript, component links and the complete static reference remain usable.

Selections live in shareable URLs, including the selected tab and property
anchors. Back/forward restores them; obsolete options are normalized by the
upstream package. Legacy Info links open Notes; old Input & return tab links open
Return when available, or the simple return summary otherwise. Existing property,
result-member, and concept anchors stay valid. No settings
are omitted merely because an example omits them.
Completed and streaming results stay distinct; planned components retain their notices.

### Data ownership and synchronization

There are three layers:

1. **Casai owns the contract and content.** `casai/docs/matrix` supplies the
   dependency-free `@casai/matrix` modules: controls, transitions, reference forms,
   descriptions, examples, types, and licenses. Fix content and selection rules
   there. The website does not import the Casai runtime or execute model calls.
2. **This repository saves a generated package snapshot.**
   `sites/casai.run/docs/matrix/` is an exact LF-normalized copy, not a second
   authored reference. `docs/matrix-source.json` records the Casai commit, local
   modification status, and SHA-256 for every copied file. Commit both on sync.
3. **The website owns presentation.** `sites/casai.run/reference/` contains the
   renderer shared by static HTML and the browser, URL state, browser behavior,
   and Eleventy integration. `public/quick-reference.css` supplies the responsive
   layout using the existing light/dark theme. esbuild bundles the browser code;
   generated bundle/export intermediates live only in `.cache/casai-reference/`.

Casai's small `eleventy.config.mjs` extends the shared configuration and imports
its reference builder. The registry's optional `config` field selects it for
build/dev/publish. The builder compiles browser and static-rendering entries from
the same snapshot. Its static bundle is keyed by content, so Node's module cache
cannot retain old reference data during preview rebuilds. Casai watches these
sources without making Cascada import or watch them.

```sh
# Refresh from the sibling casai checkout, including current local edits.
npm run matrix:sync
# Or select another checkout explicitly.
npm run matrix:sync -- --source C:\Projects\casai
# Verify both saved hashes and content against that checkout, without writing.
npm run matrix:check
# Build or preview the saved snapshot.
npm run build -- casai.run
npm run dev -- casai.run
```

Synchronization replaces only changed package files and removes obsolete files,
keeping the watched directory in place so Windows previews can remain open.
It writes the provenance manifest last; `matrix:check` detects an interrupted sync.
Synchronization never pulls, builds,
or changes the Casai checkout. When changing its API/dependency snapshots, run
Casai's `npm run docs:matrix` and `npm run test:matrix` first, then synchronize.
Ordinary website install/build/dev/publish works without the Casai checkout and
never silently refreshes it. CI can verify freshness with `matrix:check` when
both repositories are available. Source links use the recorded commit; local
changes are explicitly marked and identified by file hashes.

### Static publishing and verification

`referenceSelections()` in Casai enumerates API forms. All form URLs are mapped
to one physical reference page using grouped Apache rewrite rules generated
from that catalog. The local preview uses the same route catalog. The browser
restores the component, options, tab and anchor from the URL and renders it
using the shared data and templates already in the reference bundle. There are
no per-form HTML, JSON or Markdown files and no server-side application runtime.

Individual Markdown and JSON exports are generated in the browser. Legacy
export URLs redirect to the corresponding form with `?download=md` or
`?download=json`. These are browser download routes, not raw HTTP data endpoints;
the generated JSON contents retain schema version 3. The compact `index.json`
uses schema version 4 to identify this export mode and list interactive routes,
static Read all anchors, selections, catalog, concepts and versions.

The single Markdown and Read all HTML remain real static files with every
chapter and component contract plus representative examples. The forms index
links directly to these static anchors as well as the interactive view. Form
URLs share the interactive page's canonical URL; the static Read all page keeps
its own canonical. SDK notices/licenses remain under `notices/`. Tests enforce
a publication budget below 50 files and 12 MB to catch repeated exports.

`reference/export-reference.mjs` defines what the linear publication exports
from the existing matrix data. It groups forms under their components, factors
property and method rules into shared entries with explicit conditions, and
defines nested shapes and long types once. Source modifiers share explanations;
contextual notes link to their existing chapters. The authored chapters are
included without editorial changes. One base example per component and a small
explicit selection of distinct patterns are included; all example combinations
remain available in the interactive matrix and its individual downloads. There
is no separate authored summary or AI documentation. Read all renders exactly
the same generated Markdown. Contract and anchor checks accompany budgets of
750 KB for Markdown, 1.1 MB for its HTML and at most 25 matrix examples.

The old publication and interrupted uploads remain on the server until a
separately reviewed cleanup. A smaller build does not remove those remote
copies; back them up and plan that cleanup when migrating a nearly full host.

Run `npm test` for both websites and all tests. For focused reference work, run
`npm run build -- casai.run`, then
`node --test tests/matrix.test.mjs tests/matrix-client.test.mjs`.
The checks cover every published form and export, snapshot integrity, anchors,
URL restoration, selection transitions, clipboard contents, tabs, search, and
history. Interaction tests use an isolated JSDOM document; visual browser review
remains a separate check. Stop the dev server before production builds/tests
that write the same output directory.

## Adding another website

1. Add its domain to `sites.json` with a unique port and uppercase `envPrefix`.
2. Create `sites/<domain>/_data/site.json`, `pages/`, and `public/`. Copy a site
   metadata file and set its name, URL, menus, theme fields, and blog settings.
3. Add `public/brand.css`, `public/logo.svg`, and `pages/index.md`. The page
   defaults file contains `module.exports = require('../../../shared/data/pages.cjs');`.
   Put any palette overrides in `shared/public/colors.css` under
   `:root[data-site="<domain>"]`; reserve `brand.css` for layout styles.
4. Add posts or a documentation profile only when needed.
5. Copy the root `.env.example` to `sites/<domain>/.env` and configure its account
   and `OVH_SFTP_REMOTE_DIR`. Shell/CI overrides use the site's `<PREFIX>_OVH_SFTP_*`.
6. Run `npm run build -- <domain>` and `npm run publish -- <domain> --dry-run`.

The same dev/build/docs/publish commands then include the new site automatically.
There is no need to add another package, dependency set, layout copy, or script.
