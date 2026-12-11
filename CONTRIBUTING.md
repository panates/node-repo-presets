# Contributing

Thanks for being willing to contribute!

## Submitting Bug Reports

Please use the [GitHub issue tracker](https://github.com/panates/node-repo-presets/issues). 

Before creating a new issue, do a quick search to see if the problem has been reported already.

## Contributing

### How do I setup the project?

1. Fork the repo
1. Install dependencies with [pnpm](https://pnpm.io): `pnpm install`
1. Ensure everything is working: `pnpm test` and `pnpm run qc`

### What's the workflow?

1. Create your feature branch from `dev`: `git checkout -b my-new-feature dev`
1. Write code
1. If you changed a `.d.ts` file, regenerate the API reference with `pnpm run docs` and commit `docs/api` with it. CI fails when `docs/api` is out of date.
1. Once complete, submit a [pull request on GitHub](https://github.com/panates/node-repo-presets/pulls) against `dev`.
