# Sutairu Website (`sutairu.dev`)

The official website for **Sutairu** (`sutairu.dev`), a lightweight, high-performance utility CSS framework with real-time file scanning, atomic CSS generation, themes, and on-demand compiled icons.

This repository (`sutairu-website`) contains **only the website**—the core CSS compiler CLI and interactive local playground live in the main [`sutairu`](https://github.com/MerlinChatou/sutairu) repository (`@merlin-chatou/sutairu`).


## Related Repositories

* **CSS Framework (`sutairu`):** [github.com/MerlinChatou/sutairu](https://github.com/MerlinChatou/sutairu) — Core CLI (`sutairu`), local playground (`sutairu-play`), themes, and icon sources.


## Local Development

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

*(If your project uses `pnpm`, `yarn`, or `bun`, substitute your preferred package manager.)*

### Building for Production

Generate the production build and preview it locally:

```bash
npm run build
npm run preview
```



### Deploying

Pushing to `main` does not deploy. Pushing a version tag does: `.github/workflows/deploy.yml` runs the tests and the build, then deploys to Firebase App Hosting. The tag must match the version in `package.json`:

```bash
git tag -a v1.9.1 -m "Website for Sutairu v1.9.1"
git push origin v1.9.1
```

The workflow signs in to Google Cloud with Workload Identity Federation, so no key is stored. It reads two repository variables: `GCP_WORKLOAD_IDENTITY_PROVIDER` and `GCP_SERVICE_ACCOUNT`.


## Working with Sutairu in This Repo

Because this repository is the website itself, it consumes `@merlin-chatou/sutairu` to style its own pages and components.

```bash
npm install -D @merlin-chatou/sutairu
```

Typical workflows when updating site styles or testing framework features:

```bash
# Run the Sutairu CSS compiler
npx sutairu

# Launch the interactive local playground
npx sutairu-play
```

See the [`sutairu` README](https://github.com/MerlinChatou/sutairu#readme) for full details on `sutairu.config.js`, CLI flags (`--watch`, `--output`, `--themes`, `--safelist`, `--theme-json`, `--ext`, `--verbose`, `--label`), and theme configuration.



### Upgrading Sutairu

After bumping `@merlin-chatou/sutairu`, regenerate the CSS (`npx sutairu --once`) and the docs (`node docs/build-docs.js`), update the navbar badge, then run:

```bash
npm test
```

The tests check that every version reference agrees with the installed package, that the committed CSS, themes JSON and docs pages match a fresh build, that every class the site uses still generates CSS (known exceptions are listed in `tests/fixtures/unresolved-classes.json`; rewrite that list with `UPDATE_BASELINE=1 npm test`), that every `--su-*` variable the CSS reads is defined, and that the Sutairu JavaScript APIs and icon data the site imports keep their shape.



## Documentation Pages

The Markdown for the documentation pages lives in the [`sutairu`](https://github.com/MerlinChatou/sutairu/tree/main/docs) repository and ships in the npm package. `docs/build-docs.js` reads it from `node_modules/@merlin-chatou/sutairu/docs` and writes one HTML page per Markdown file to `static/docs/v<major>/` and `docs/dist/v<major>/`, taking the major version from the installed package. The pages are served at `/docs/v1/<category>/<page>.html` and opened in `DocumentationModal`. The build output is committed, because the deployment only runs `vite build`.

To edit the docs and see the result on the site, link your local `sutairu` checkout (cloned next to this repository) and keep the build watching:

```bash
npm link --no-save ../sutairu   # node_modules/@merlin-chatou/sutairu → ../sutairu, package.json unchanged
npm run dev                     # dev:docs rebuilds a page each time you save it in ../sutairu/docs
```

`npm install` replaces the link with the published package again. Another option is a `"@merlin-chatou/sutairu": "file:../sutairu"` dependency, but don't commit it. `SUTAIRU_DOCS=/some/folder node docs/build-docs.js` builds from any other folder of Markdown pages.

Commit doc changes in `sutairu`. Once a release ships them, update the dependency here and commit the rebuilt pages.



## Contributing

Contributions to the `sutairu.dev` website—such as examples or UI refinements—are welcome via pull requests on [`MerlinChatou/sutairu-website`](https://github.com/MerlinChatou/sutairu-website).

* **Framework issues & features, documentation pages:** Open an issue or PR in [`MerlinChatou/sutairu`](https://github.com/MerlinChatou/sutairu).
* **Adding new icons:** Follow the [icon contribution guide](https://github.com/MerlinChatou/sutairu/blob/main/src/icons/README.md) in the framework repository.


## License

[MIT](https://opensource.org/licenses/MIT)