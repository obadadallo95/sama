# Sama

Bilingual digital menu platform for Syrian restaurants in Germany with Arabic and German support.

## Project Status

- Public concept status: approximately 70% complete
- Current state: active concept and early implementation, not a finished production release yet
- Portfolio note: kept public because the direction is promising and the product use case is real

## Product Direction

Sama is intended to help Syrian restaurants present menus in a more polished and accessible format for both Arabic-speaking and German-speaking customers.

The repository currently contains foundation work and implementation progress, but the public presentation is still behind the product idea itself.

## Planned Focus

- Bilingual restaurant menu browsing
- Clean mobile-first experience
- Strong Arabic and German readability
- Better presentation for restaurant branding and ordering context

## Technical Base

- React
- TypeScript
- Vite

## Template Notes

Some of the original Vite template documentation remains below for technical reference. The repository is no longer intended to be presented as a plain starter template.

If you are developing a production application, you may still want to enable stricter type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
