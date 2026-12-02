# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A Vite + React 19 + Redux + TypeScript project that exists to demonstrate unit and integration testing of a React/Redux app with Vitest and React Testing Library. The project was originally a Jest + Enzyme (CRA) example, hence the repo name `jesting-react`; it now uses Vitest + React Testing Library (`@testing-library/jest-dom` keeps its name but works with Vitest). The app itself is tiny: a "Get posts" button dispatches a thunk that fetches posts from jsonplaceholder and renders them.

## Commands

- `npm run dev` — dev server on http://localhost:5173
- `npm run build` — production build into `dist/`
- `npm test` — Vitest in watch mode; `npm run test:run` for a single run (it also writes an HTML report to the git-ignored `test-report/`; `npm run test:report` serves it. `@vitest/ui` must match the `vitest` version)
- Single test file: `npx vitest run src/components/button/button.spec.tsx`
- Single test by name: `npx vitest run -t "test name"`
- `npm run typecheck` — `tsc --noEmit` (also runs as part of `npm run build`)
- `npm run lint` — ESLint 9 flat config written in TypeScript (`eslint.config.ts`, using `defineConfig` from `eslint/config`; it is loaded through the `jiti` devDependency, so keep that installed). ESLint is held at 9 because `eslint-plugin-react` does not yet support 10.

## Architecture

- `index.html` is at the repo root (Vite entry); it loads `src/index.tsx`, which mounts `App` with `createRoot` inside a react-redux `Provider`. Files containing JSX must use `.tsx`. TypeScript is pinned to 6.0.x because `typescript-eslint` does not support 6.1+/7 yet.
- All components are function components. `src/App.tsx` reads and dispatches through the typed hooks `useAppSelector` / `useAppDispatch` in `src/hooks.ts` (built with `.withTypes<RootState>()` / `.withTypes<AppDispatch>()`); use those instead of raw `useSelector`/`useDispatch`, and don't use `connect` (deprecated in react-redux 9). It renders `Header`, `Headline`, a `SharedButton` (while there are no posts) and a list of `ListItem`s (once posts exist).
- Redux Toolkit 2 (it bundles redux and redux-thunk; don't depend on them directly): `src/store.ts` combines reducers, exports `RootState`, `setupStore(preloadedState?)` (a `configureStore` factory; thunk + DevTools come by default), the app `store`, `AppStore` and `AppDispatch`. The posts feature is one slice in `src/features/posts/postsSlice.ts`: the `Post` type, the `fetchPosts` `createAsyncThunk` (axios; errors are swallowed because `rejected` is not handled) and the reducer.
- Styling is SCSS (no Bootstrap). The GTA VI "Vice City" look is one portable, self-contained file, `src/styles/gta-vi-theme.scss` (palette/font `!default` variables, `:root` CSS variables, and the classes `app-body`, `app-nav`, `navbar-brand`, `app-title`, `btn-suggest`, `btn-clear`, `app-card`, `form-control app-input`). It is imported **once** in `src/index.tsx`; never `@use` it from component stylesheets (that would duplicate its CSS). Component `styles.scss` files hold layout only and read colours/fonts via `var(--…)` tokens. Fonts come from `@fontsource` packages imported in `src/index.tsx`.
- Components in `src/components/<name>/` each have `index.tsx`, `styles.scss` and a colocated spec. Component props are exported TS interfaces (there are no runtime `propTypes`).

## Testing conventions

- Vitest runs in jsdom with globals enabled (`vi`, `describe`, `test`...); config is in `vite.config.ts`. `src/setupTests.ts` loads jest-dom matchers, sets RTL's `testIdAttribute` to `data-test`, and cleans up after each test.
- Select elements with `screen.getByTestId("...")` / `queryByTestId` — this maps to the `data-test="..."` attributes in the markup. Keep those attributes when editing components.
- Shared helpers are in `/utils/index.ts` (outside `src/`): `testStore(initialState)` wraps `setupStore`, so it builds a real store configured exactly like the app (`dispatch` accepts thunks). Import with a relative path (e.g. `../../../utils`). Render components that use the Redux hooks inside `<Provider store={testStore(state)}>`.
- Specs are named `*.spec.tsx` / `*.spec.ts` (components, reducers) or `*.test.tsx` (`App.test.tsx`). Integration tests live in `src/_integrationTests/` and use `axios-mock-adapter` to mock axios plus `testStore` to assert on real store state after dispatching `fetchPosts`.
