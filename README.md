# VoxelSite

Open-source AI website builder. Build in Studio with your own provider key, or connect an external AI tool through private Studio MCP. Describe your business and turn the result into a complete, self-hosted website — pages, layout, copy, styling, and forms. Plain PHP and SQLite, no framework, no SaaS, no vendor lock-in. You own every file.

[![VoxelSite — describe your website and the AI builds it](https://voxelsite.com/assets/screens/create-chat.webp)](https://voxelsite.com/demo)

## Links

- Website: [voxelsite.com](https://voxelsite.com)
- Documentation: [voxelsite.com/docs](https://voxelsite.com/docs)
- Live demo: [voxelsite.com/demo](https://voxelsite.com/demo)
- Source and issues: [github.com/NowSquare/VoxelSite](https://github.com/NowSquare/VoxelSite)

## License

VoxelSite is open source under the GNU Affero General Public License v3.0 — see [LICENSE](LICENSE). Use it, modify it, and self-host it freely, for yourself or for clients, on as many installs as you want.

---

## What's included

- **AI Studio** — a chat-driven interface to create and edit multi-page websites in plain language; new sites use a drawn design direction, and an optional design review scores each generation the way a studio would
- **Studio MCP** — connect an external AI tool to inspect the private draft, prepare an exact review, apply it and publish separately; built-in provider keys are optional
- **Code Editor** — built-in Monaco editor with file explorer, multi-tab editing, and create/delete
- **Site** — a structural graph of pages, partials, routes, tokens, and assets, with impact analysis, blast-radius queries, page management (rename, change URL, move, delete with automatic reference cleanup), and an AI orchestration console for site-wide changes you review and apply transactionally
- **Visual Editor** — click-to-edit text, swap images, adjust styles, reorder sections, add sections from a picker, and describe changes with AI — all on the live preview
- **Live Preview** — see every change before publishing
- **AI Router** — optional Jev routing selects the model, instructions and site context for each request. Small edits can use a faster model; larger changes use a stronger one
- **Undo/Redo** — revision history for generated edits, including exact text replacements through AI Router
- **Website References** — paste any public URL as design inspiration to create or restyle sites
- **Snapshots** — capture and restore the draft, published website, or both, with exact reviews and recovery records
- **Design Library** — save, compare, and switch between entirely different designs
- **Notes** — a private scratchpad that doubles as AI prompts
- **Board** — a kanban task tracker with cards, drag-and-drop, and linked pages
- **Asset Manager** — upload images, files, and fonts
- **Actions** — define interactions (reservations, signups, inquiries) that serve both human visitors (a form bar with file uploads) and AI agents (MCP tools) at once
- **Forms** — submission handling with validation, spam protection, and email notifications
- **Agent API** — authenticated REST endpoints for external AI agents and automation tools (Zapier, Make.com, n8n) to manage pages, settings, assets, publishing, and prompts
- **Team** — invite editors and viewers with role-based access
- **AEO** — built-in AI discoverability (`llms.txt`, schema, MCP endpoint)

Pages, styles, scripts, uploaded assets, site data and form definitions stay in the private draft until Publish. Reviews show the exact files and metadata that will change. Stable operation IDs let you check an interrupted request, continue bounded work, or recover retained originals without repeating the edit. Unresolved dependencies are disclosed; unsafe propagation, stale reviews and independent edits are refused. Protected recovery archives remain available until their work is resolved.

Business operations have their own effects: submissions and Action bookings are live records, while account changes, connection management and favicon replacement are explicitly labeled administrative or live actions. Website snapshots do not restore accounts, credentials or business records.

### Connect an external AI tool

In **Settings → Connections**, activate the private workspace, choose **Codex**, **Claude Code**, or **Other MCP client**, and create a credential with the access it needs. The owner flow reveals the secret once and provides an environment-variable configuration example for `https://your-site.example/_studio/mcp.php`. Keep the secret in your client environment, not in website files.

Start with a read: ask the client to inspect the site and summarize its pages. Then ask it to prepare a small edit, review the retained diff, apply it, and inspect Preview. Publish is a separate step. Copying configuration is not proof of a connection; Settings reports authentication, successful use and permission failures from actual requests.

Studio MCP does not call VoxelSite's built-in providers or AI Router. Your external AI service may have its own costs. The visitor endpoint at `/mcp.php` is separate: it exposes published business information and visitor interactions, never private authoring access. Client-specific qualification is recorded separately from supported protocol and tool contracts.

### Supported AI providers

For built-in Studio generation: Anthropic Claude, OpenAI, Google Gemini, DeepSeek, or an OpenAI-compatible endpoint. You bring your own key; provider keys are encrypted at rest. You can install for external AI only, or choose to set up AI later.

**Output limits:** Settings shows your configured ceiling, the effective generation limit, and the model's context window. Section edits use at most 16,000 tokens. Compatible endpoints can use documented output/context overrides for each exact model ID and server URL. Empty responses report an error; responses that reach their limit after saving files report partial completion.

### AI Router

AI Router uses TypeSafe's Jev model to assess each request, then selects the
writing model, prompt instructions and relevant site context. Small copy edits
can use your **Faster model** with focused context; new pages, layouts and
site-wide changes use your **Stronger model**. Both belong to your selected AI
provider. Questions have a read-only answer path. Exact replacements of a
uniquely selected text element can apply without a writing-model call and support
normal undo.

To enable it, open **Settings → AI Router**, turn **Enable AI Router** on, enter
your TypeSafe key, choose both models and click **Save AI Router**. Off uses your
default model and instructions with no TypeSafe calls. If the key, routing or
model choices are unavailable, the request uses normal editing and reports the
fallback. All editing tools remain available. The TypeSafe key is encrypted and
never returned by settings reads.

Routing applies to Studio and Agent generation requests. It does not check every
manual edit or file sent to publish. TypeSafe remains optional. Live token and
dollar savings have not been verified; the classification call also has a cost.

---

## What you get

Everything VoxelSite needs to run ships in the repository. Clone it and it runs as-is — no build step, no `composer install`, no Node.js on your server.

| Included | Notes |
|----------|-------|
| PHP source + engine | Plain PHP, custom micro-router — no Laravel or Symfony |
| `vendor/` | Composer dependencies, committed and ready |
| Compiled Studio assets | `_studio/ui/dist/` CSS and JS, pre-built — no Node.js required |
| SQLite database | Created by the installer — no database server to set up |
| Migrations | Applied automatically on every Studio load |

The websites VoxelSite generates are standard HTML, CSS, PHP, and vanilla JavaScript — they keep running even if you delete the Studio.

### Requirements

| Requirement | Minimum |
|-------------|---------|
| PHP | 8.2+ |
| Web server | Apache or LiteSpeed (`.htaccess` included), Nginx, or any PHP host |
| Database | SQLite — bundled with PHP, nothing to install |

**Required PHP extensions:** `pdo_sqlite` `openssl` `json` `curl` `mbstring` `gd` `zip`

Most shared hosts include all of these. The installer's system check confirms every requirement before you continue.

Background prompts through the Agent API require a Unix-like host, `exec()`, and a working PHP CLI. The API checks these before accepting a job. On Windows, use Studio for generation and editing.

---

## Installation

Three steps: get the files, point your web server at the project, and open the Studio. The first visit launches a short setup wizard that creates your database and configuration for you. Nothing to compile, no config file to edit by hand.

### Step 1 — Get the files

Clone the repository into your web root (a VPS, or any shared host with SSH and Git):

```bash
git clone https://github.com/NowSquare/VoxelSite.git .
```

The clone includes `vendor/` and the pre-built Studio assets, so it runs immediately — no `composer install`, no `npm install`.

**No SSH or Git on your host?** Download the latest [release archive](https://github.com/NowSquare/VoxelSite/releases), extract it, and upload the contents with FTP/SFTP or your control panel's file manager. Use `voxelsite-v1.33.0.zip` for a fresh installation. Existing sites use the separate `voxelsite-v1.33.0-upgrade.zip`, which preserves the homepage, favicon and hosting configuration.

### Step 2 — Point your web server at the project root

VoxelSite serves from the **project root** — not a `public/` subfolder, because it is not a Laravel app. Put the files in your document root (typically `public_html/`). The bundled `.htaccess` handles clean URLs and protects the Studio, data, and uploads on Apache and LiteSpeed.

On Nginx, add the one-time clean-URL rules from the [installation guide](https://voxelsite.com/docs/getting-started/installation) — there is no `.htaccess` equivalent for Nginx.

Make these directories writable by the web server (`755` or `775`): `_studio/data`, `_studio/preview`, `assets`.

### Step 3 — Open the Studio and run the installer

Open `yourdomain.com/_studio/`. With no configuration yet, VoxelSite takes you straight to the installer — there is no special URL to remember. The wizard takes about a minute:

| Step | What happens |
|------|-------------|
| System check | Verifies your PHP version, required extensions, and writable directories |
| AI setup | Choose built-in AI, an external AI tool, or setup later; only built-in AI needs a provider key |
| Admin account | Creates your Studio login |
| Site name | Names your site and finishes setup |

When it finishes you land in Studio. Use built-in chat, connect an external tool in Settings → Connections, or work with the editor. Private workspace activation verifies hosting access protection before external authoring is enabled.

> A fresh installation shows the shipped placeholder until your first publish. Work in `/_studio/` and publish when you are ready.

---

## Updating

Use **Studio → Settings → Updates** to stage an upgrade ZIP or, on supported Git hosts, an exact Git commit. Staging does not activate code. Inspect the replacement and preservation list, approve the exact review as owner, then apply it. If a request is interrupted, use the retained status and continuation controls.

For an existing site, choose **`voxelsite-v1.33.0-upgrade.zip`**. The fresh-install ZIP contains a default homepage and hosting files; it is not an in-place upgrade archive. Both update paths protect the private workspace, database, configuration, uploads, website files and recovery records. Git staging requires supported host capabilities; ZIP updates require no shell access. See the [Updating guide](https://voxelsite.com/docs/getting-started/updating).
---

## Site modes: plain PHP or Studio

Most sites are never edited by their owner. For those, the Studio's transactional layer (a private draft, reviewed change sets, history, publish recovery, rollback) is overhead: it hashes, copies and retains the site on every change. So a site runs in one of two modes, chosen per site.

| | `direct` | `studio` |
|---|---|---|
| What the site is | Plain PHP files in the site folder. That folder is the only copy. | A live folder plus a private draft. Edits go to the draft and are published as reviewed releases. |
| Editing | The editor (and FTP, git, rsync, an agent) writes straight into the site folder. Edits are live at once. | The editor and the AI tools write to the private draft. Nothing is live until it is published. |
| Publish | A build in place: `assets/css/tailwind.css`, `sitemap.xml`, `robots.txt`, `llms.txt` and the other derived files. It writes only what changed. | A reviewed release with a retained recovery copy. |
| Rollback | None. Use git or your backups. | Change sets, revisions, snapshots and publish recovery. |
| What a change costs | The size of what you changed. Existing media is never read. | The size of the text of the site (about 1.3 times for a change, about 10 times for a publish), plus a one-off hash of new media. |
| Default | New installations. | Existing installations (a site without a setting keeps working as before). |

### Choosing and changing the mode

The mode is the key `site_mode` in `_studio/data/config.json` (`"direct"` or `"studio"`). The environment variable `VS_SITE_MODE` overrides it. The command line does the switching safely:

```
php _studio/site-mode.php status                 # mode, site folder, limits, number of pages
php _studio/site-mode.php build                  # direct sites: make the derived files in place
php _studio/site-mode.php studio --confirm       # turn the transactional layer on for this site
php _studio/site-mode.php direct --confirm       # back to plain PHP
```

**Turning on rollback for one customer.** Run `php _studio/site-mode.php studio --confirm` for that site and make sure PHP's `memory_limit` fits the site (see below). The command takes the existing files over as the private draft (media is hardlinked, not copied; engine and vendor files are left out), records which files the site owns so the first release does not mistake them for foreign files, and rebuilds the page registry. From then on the site behaves as every earlier release: edits land in the draft, the review lists only what changed, publishing is a reviewed release, and snapshots and recovery work. The private AI context (`assets/data/memory.json` and `design-intelligence.json`) moves into the draft and leaves the site folder: it is never taken over as published, so every snapshot after the switch, including the website as it was before the first publish, can be restored to the live site. A first draft snapshot ("Switched to Studio mode") marks the switch in the history, and the live website can be captured before the first publish too. Turning it off again (`direct --confirm`) makes the site folder the only copy: draft changes that were never published do not go live, but the draft is kept first as a snapshot ("Draft when switching to direct mode") that can be restored later, the private AI context goes back into the site folder, and reviews prepared in Studio mode stop applying. Neither switch runs while a website change is unfinished. A snapshot taken in direct mode lists media without reading it; restoring it never empties media, in either mode.

**What direct mode asks of you.**

- One writer at a time. There is no lock and no review between two people or agents who edit the same file. Put the site folder in git if you want history.
- Run `php _studio/site-mode.php build` (or press Publish in the editor) after a batch of changes, so the stylesheet, sitemap and `llms.txt` match the pages.
- The two prepared-release tools (`publish.prepare`, `publish.apply`) refuse with `feature_disabled` and say why, because there is no draft to release. Everything else in the editor works on the site folder.
- Existing media is listed by name and size and left alone: the editor never reads it into memory.

### Size: no fixed limits

Earlier releases refused a draft above 500 files or 32 MiB and a publication above 700 files or 40 MiB, and kept at most 512 MB of retained changes per site. Those numbers are gone. What a host can really do decides:

- **Media is streamed, never loaded.** Hashing, staging, review, publish and recovery handle media by hardlink, streamed copy and a cached hash (kept per file identity, so a hardlinked copy is hashed once). Only the few media files an operation explicitly replaces or deletes are read, and a text change on a site with a 3 GB film needs no more memory than on a site without it.
- **Text is held in memory** while a change or a release is prepared: about 1.3 times the text of the site for a change and about 10 times for a publish. When that will not fit in PHP's `memory_limit`, the operation stops before it starts, says how much memory it needs and what to raise, and leaves the site untouched. A site of 10,000 pages of 20 KB (200 MB of text) needs a `memory_limit` of about 3 GB for a Studio publish, and far less for direct mode.
- **Disk** is checked against the real size of what is about to be kept, with a 64 MiB margin, instead of a fixed reservation.

`site_limits` (environment variable `VS_SITE_LIMITS` or the key in `config.json`) is `off` by default. `legacy` brings the old numbers back, which the tests that exercise those limits use.

Measured on a laptop (see `_studio/tests/SiteModeTest.php`, `McpScalableStagingTest.php` and `McpUnlimitedPublishTest.php`): a direct build of 1,200 pages beside 3 GB of media takes 0.8 s and an editor save 0.5 s; a Studio text change next to a 3 GB film reviews and applies with 6 MiB of extra PHP memory; a Studio release that carries a new 1.5 GB film publishes with 6 MiB of extra PHP memory.

## Package structure

```
/                   → Your live website (generated by AI)
/_studio/           → Admin Studio, installer, engine, compiled UI
/_partials/         → Published site partials (header, footer, nav)
/_studio/preview/   → Private draft, including its own mutable assets
/assets/            → Published CSS, JS, images, fonts, data, forms
/_data/             → Form submissions and uploads (private)
/vendor/            → PHP dependencies (required — do not delete)
```

---

## Demo mode

Show the Studio to others without giving them real access:

1. Create a `.demo` file in the project root: `touch .demo`
2. The login page pre-fills demo credentials (`demo@example.com` / `welcome3210`)
3. The Studio runs in **read-only mode** — write operations (publish, delete, AI generation) are blocked. The preview Actions Bar stays interactive but uses a safe stub that writes no real data
4. A persistent DEMO badge appears in the top bar
5. Your site's root URL serves a complete, styled demo website with an interactive Actions Bar
6. The Designs gallery shows curated, industry-specific landing pages
7. To disable: `rm .demo` (instant, no restart)

**Hide chrome for screenshots:** add `hide_banner=true` to the `.demo` file to suppress the DEMO badge and login chrome while keeping read-only enforcement active.

Demo mode never modifies your live workspace — it reads shipped fixture data. Real owner login still works alongside the demo session.

> The `.demo` file is an installation-wide switch. While it exists, all Studio writes and all `submit.php` form submissions are blocked. If your site is published, unpublish first so the live `index.php` (with demo detection) is restored and live forms keep working.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Root URL returns 403 | Check the host permissions and default placeholder; open `yourdomain.com/_studio/` for setup |
| Installer says "Cannot reach server" | **Apache:** enable `mod_rewrite` and `AllowOverride All`. **Any server:** verify PHP 8.2+ runs and `.php` files are processed |
| Blank page / 500 error | Verify PHP 8.2+ is active and the required extensions are installed |
| Permission errors | Make `_studio/data`, `_studio/preview`, and `assets` writable (`755` or `775`) |
| Routes return 404 (Apache) | Enable `mod_rewrite` and `AllowOverride All` |
| Pages show the homepage (Nginx) | Add clean-URL rewriting to your Nginx config — see [Installation → Nginx](https://voxelsite.com/docs/getting-started/installation) |
| AI not responding | Check your API key in Settings; verify cURL and outbound HTTPS work |
| Upload fails (file size) | Increase `upload_max_filesize` and `post_max_size` in PHP settings |
| Generation stops early, missing CSS/JS | PHP execution timeout is too low. Set `max_execution_time`, `request_terminate_timeout`, and `fastcgi_read_timeout` to at least 600 — see [Server timeouts](https://voxelsite.com/docs/getting-started/requirements) |

---

## Security

- The Studio is protected by login, session tokens, and CSRF checks
- Use HTTPS in production
- Keep regular backups of the private workspace, `_studio/data/`, published website files, `assets/`, and `_data/`
- Connection credentials are account-bound and audience-specific; revoke a lost credential in Settings → Connections
- Do not remove the shipped `.htaccess` files — they protect the Studio, data, and uploads

---

## Stack

| Layer | Technology |
|-------|------------|
| Backend | PHP 8.2+ — custom micro-router, no Laravel or Symfony |
| Database | SQLite 3 (via PDO) |
| Studio frontend | Vanilla JavaScript (ES modules, bundled with esbuild) |
| Studio styling | Tailwind CSS (compiled with `@tailwindcss/cli`) |
| Code editor | Monaco Editor |
| Generated websites | HTML, CSS (Tailwind utilities compiled to static CSS), PHP, vanilla JavaScript |

No Node.js or Composer is needed at runtime. The full Studio source and build system ship in the repo, so you can modify and rebuild the interface if you want — see the [Tech Stack docs](https://voxelsite.com/docs/getting-started/tech-stack).

---

## Support

Documentation lives at [voxelsite.com/docs](https://voxelsite.com/docs). For bugs and questions, open an issue at [github.com/NowSquare/VoxelSite/issues](https://github.com/NowSquare/VoxelSite/issues) with your PHP version, hosting type, and the exact error or a screenshot.
