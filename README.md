# React Redux Unit & Integration Testing

A small React + Redux + TypeScript app built to demonstrate how to unit-test components and reducers and how to integration-test a Redux thunk end to end.

The app shows a "Get posts" button. Clicking it dispatches the `fetchPosts` thunk, which loads 10 posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com/) into the Redux store; the button is then replaced by the list of posts.

## Tech stack

**App**

- [React 19](https://react.dev/) (function components) + [TypeScript](https://www.typescriptlang.org/)
- [Redux Toolkit 2](https://redux-toolkit.js.org/) (`configureStore`, `createSlice`, `createAsyncThunk`) and [react-redux 9](https://react-redux.js.org/) (hooks)
- [axios](https://axios-http.com/) for HTTP
- [Sass](https://sass-lang.com/) for styles, with a GTA VI-inspired "Vice City" theme (`src/styles/gta-vi-theme.scss`, a single portable file) and self-hosted [Fontsource](https://fontsource.org/) fonts (Bebas Neue, Poppins)
- [Vite](https://vite.dev/) for dev server and bundling

**Testing and tooling**

- [Vitest](https://vitest.dev/) with jsdom
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/), `user-event` and `jest-dom` (the DOM matchers library; despite its name it works with Vitest)
- [axios-mock-adapter](https://github.com/ctimmerm/axios-mock-adapter) for mocking HTTP in integration tests
- Vitest `default` + `html` reporters (`@vitest/ui`)
- ESLint 9 (flat config) with `typescript-eslint`

## Getting started

Requires Node `^20.19.0` or `>=22.12.0` (Vite's requirement).

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Script              | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server (`npm start` is an alias) |
| `npm run build`     | Type-check with `tsc`, then build into `dist/`      |
| `npm run preview`   | Serve the production build locally                  |
| `npm test`          | Run Vitest in watch mode                            |
| `npm run test:report` | Serve the HTML test report from `test-report/`    |
| `npm run test:run`  | Run all tests once                                  |
| `npm run typecheck` | Run the TypeScript compiler without emitting        |
| `npm run lint`      | Run ESLint                                          |

## Project structure

```
index.html                 Vite entry, loads src/index.tsx
src/
  index.tsx                Mounts <App /> in a react-redux <Provider>
  App.tsx                  Root component (uses the Redux hooks)
  styles/gta-vi-theme.scss Portable "Vice City" theme: CSS variables + classes, loaded once
  hooks.ts                 Typed useAppSelector / useAppDispatch
  store.ts                 Root reducer, setupStore(), app store, RootState / AppDispatch types
  features/posts/          postsSlice.ts: Post type, fetchPosts thunk, posts reducer
  components/<name>/       index.tsx, styles.scss and a colocated spec
  _integrationTests/       Thunk + store integration test
  setupTests.ts            Vitest setup (jest-dom, test id attribute, cleanup)
utils/index.ts             Test helper: testStore()
```

## Testing

Run everything once with `npm run test:run`. It prints the default terminal report and also writes an HTML report to `test-report/` (needs `@vitest/ui`); view it with `npm run test:report`. To run a single file or test:

```sh
npx vitest run src/components/button/button.spec.tsx
npx vitest run -t "Should emit callback on click event"
```

What is covered:

- **Component tests** (`src/components/*/*.spec.tsx`) render each component with React Testing Library and check what appears in the DOM, including the click callback of `SharedButton` and components that render nothing when required props are missing.
- **Reducer test** (`src/features/posts/postsSlice.spec.ts`) checks the default state and the `fetchPosts.fulfilled` / `rejected` actions.
- **App test** (`src/App.test.tsx`) renders `App` inside a `Provider` with a `testStore` preloaded with posts.
- **Integration test** (`src/_integrationTests/integration.spec.ts`) mocks the HTTP request with `axios-mock-adapter`, dispatches `fetchPosts` against a real store and asserts on the resulting state (also when the request fails).

Conventions:

- Elements are selected with `screen.getByTestId(...)`. RTL is configured (in `src/setupTests.ts`) to use the `data-test` attribute instead of `data-testid`, so keep those attributes in the markup.
- `testStore(initialState)` in `utils/index.ts` creates a real store via `setupStore`, so it is configured exactly like the app.

## History

This project started as a Create React App + Jest + Enzyme (React 16) example, which is why the repository is called `jesting-react`. It has since moved to Vite, Vitest and React Testing Library, because Enzyme has no adapter for React 18+ and Create React App is deprecated.

## License

MIT, see [LICENSE](LICENSE).
