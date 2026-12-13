# React + TypeScript + Vite

## Contact form (Web3Forms)

The “Free network audit” form on the contact section posts to
[Web3Forms](https://web3forms.com). To connect it:

1. Create a free access key at <https://web3forms.com> using the inbox that
   should receive audit requests.
2. Create `.env.local` in the project root and add:

   ```bash
   VITE_WEB3FORMS_ACCESS_KEY=your-access-key
   ```

3. Restart the dev server (`npm run dev`) and rebuild for production.

Without a key, the form stays on the page and shows a friendly fallback error
instead of silently pretending the request was sent. The key is a public,
client-side key: restrict allowed domains in the Web3Forms dashboard if needed.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
