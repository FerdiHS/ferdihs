# Working on the portfolio

Use Node.js 24 (`nvm use` reads `.nvmrc`). Run `npm ci` to install the locked
dependencies, then `npm run dev` to start Next.js. Edit portfolio content in
`public/profile.json`.

## Validate and preview

```sh
npm test
npm run lint
npm run build
npm start
```

The build exports the site to `out/`. The preview uses Python 3.7 or newer
to serve that directory at [127.0.0.1:3000](http://127.0.0.1:3000/).
Stop the development server first and rebuild after edits.
