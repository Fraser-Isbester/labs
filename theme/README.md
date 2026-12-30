# The shared site

Every tool's site is Astro Starlight with this theme, on its own Worker at
`fraser.isbester.com/labs/<tool>`. They share the header, type, layout and docs chrome. A tool
brings its accent colour, its screenshots and its words.

airspace and pickleball are apps, not tools to install. `/labs/<slug>/` opens them directly and they
do not get a site.

Working example: [cgraph's `site/`](https://github.com/Fraser-Isbester/cgraph/tree/main/site).

## The entry page

The tool's name, one sentence, one short paragraph, one install command and one screenshot. The links
into the docs come from the sidebar. If something needs explaining, it is a docs page.

`Entry.astro` lists its props at the top. `description` replaces the tool's line from `tools.js` in
search results and link previews. Pass `image` what `getImage()` returned, not only its `src`, and
previews also get the picture's size; `imageAlt` says what it shows.

In an `.astro` file, keep a word and the inline element beside it on one line. A line break between
them drops the space in the built page: `Run` and `<code>` on two lines come out as `Run<code>`.

## Screenshots

Every picture of a tool is a capture of the tool running. Never redraw an interface in HTML, SVG or
anything else, and never give it colours or data it does not have. A tool that is only dark is shown
dark on the light page too.

- Take them with a script in the tool's repository, so that refreshing them after a change is one
  command. cgraph's is [`e2e/screenshots.mjs`](https://github.com/Fraser-Isbester/cgraph/blob/main/e2e/screenshots.mjs);
  for a terminal tool, use a [VHS](https://github.com/charmbracelet/vhs) tape.
- Capture at the size it is shown, at 2x. If the tool is unreadable shrunk to a phone, take a second
  one in a small window and put both in one `<picture>`, so that a browser downloads only the one it
  shows and the image can be eager:

  ```astro
  <picture slot="picture">
    <source media="(max-width: 40rem)" srcset={narrow.srcSet.attribute} sizes="95vw" width={phone.width} height={phone.height} />
    <img src={wide.src} srcset={wide.srcSet.attribute} sizes="(max-width: 74rem) 95vw, 72rem"
      width={shot.width} height={shot.height} alt={alt} loading="eager" fetchpriority="high" decoding="async" />
  </picture>
  ```

  `shot` and `phone` are the imported captures, and `wide` and `narrow` are what `getImage()`
  returned for them. Two images marked `class="wide"` and
  `class="narrow"` still work, but both are downloaded when they are eager.
- Say what it shows in the caption, and say so if the data is simulated.

## Add a site to a tool

1. The tool must be in [`tools.js`](tools.js). Its colours live there too.
2. Copy cgraph's `site/`, without `src/content/docs` and `src/assets`. Then change:

   | File | What |
   | --- | --- |
   | `package.json` | the name, and the slug in `labs-links <slug>` |
   | `astro.config.mjs` | the slug and the sidebar. Pass `branch: "master"` if that is the default |
   | `wrangler.jsonc` | `name`, `routes[0].pattern` and `assets.base_path` |
   | `public/favicon.svg` | the tool's mark |
   | `src/pages/index.astro` | the sentence, the paragraph, the command, the screenshot and its caption |

3. Write the docs in `src/content/docs`, starting with `start.md`. Group the sidebar as *Guides*,
   *Concepts*, *Reference*, and give pages and headings plain names: *Tools*, not *What it can ask*.
4. Generate what can be generated and commit the result, so that building a site needs only Node.
   For a command line, put this line in `cli.md` and run `labs-cli-docs <binary> <page>`:

   ```
   <!-- Generated from --help by labs-cli-docs. Do not edit below. -->
   ```

   Run it with `--check` in the job that already builds the binary. Tools on Go's `flag` package
   need `--commands a,b,c`.
5. Add `.github/workflows/site.yml`:

   ```yaml
   name: Site
   on:
     pull_request:
       paths: [site/**, .github/workflows/site.yml]
     push:
       branches: [main]
       paths: [site/**, .github/workflows/site.yml]
     workflow_dispatch:
   permissions:
     contents: read
   concurrency:
     group: site-${{ github.ref }}
     cancel-in-progress: ${{ github.event_name == 'pull_request' }}
   jobs:
     site:
       uses: Fraser-Isbester/labs/.github/workflows/site.yml@<commit>
       secrets:
         CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
   ```

6. The repository needs a `CLOUDFLARE_API_TOKEN` secret that can edit Workers and the
   `isbester.com` zone's Workers routes.

## Move a tool off GitHub Pages

The order matters. The labs Worker keeps proxying the old site until the new one takes the route.

1. Keep old addresses working: list them in `site/public/_redirects` with the full path, such as
   `/labs/tusk/features.html /labs/tusk/start/ 301`.
2. Merge the tool's site. Its Worker's route, `/labs/<tool>*`, is more specific than the labs
   Worker's and wins as soon as it deploys.
3. Check the live site, then change `served` to `"worker"` in `tools.js`.
4. Delete the tool's Pages workflow and turn Pages off.

To roll back before step 4, first make sure `served` is `"pages"` and that labs has deployed. Then
delete the tool's Worker route, and the proxy takes over again.

## Change the theme

Sites pin a commit of this repository (`npm install git+https://github.com/Fraser-Isbester/labs.git#<commit>`),
so nothing changes under them. After a theme change merges, bump the pin in each tool. If a local
build then reports broken `ec.*.css` links, delete `node_modules/.astro`: rendered pages were cached.
