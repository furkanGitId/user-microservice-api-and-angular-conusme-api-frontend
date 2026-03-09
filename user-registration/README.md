# User Registration Frontend

This folder contains a **Angular 20** single-page application that lets users register and manage their profile. It communicates with the backend API hosted in the sibling `backend-api` directory.

## High-Level Workflow

1. User enters information on the registration form.
2. Frontend sends requests to the API (`/api/users`, `/api/countries`, `/api/states`).
3. API persists data and returns JSON responses used to update the UI.
4. Components are located under `src/app` and use Angular services to make HTTP calls.

## Prerequisites & Setup

- **Node.js 18+** (check with `node --version`).
- **npm 10+** or **yarn**.

```bash
cd user-registration
npm install          # or yarn install
```

Edit the API base URL in `src/environments/environment.ts` (and the `prod` equivalent):

```ts
export const environment = {
  production: false,
  apiUrl: 'https://localhost:5001/api'
};
```

Ensure CORS is enabled on the backend to allow requests from `http://localhost:4200`.


## Running the App Locally

Start the development server:

```bash
npm start            # shortcut for ng serve --open
```

- By default the app listens on `http://localhost:4200/`.
- The page auto-reloads on file changes and shows build errors in the console.

### Common CLI Commands

Below are some useful Angular CLI commands used during development.

```bash
ng serve                # run dev server
ng build --watch        # compile without serving
ng lint                 # run linter (if configured)
ng test                 # run unit tests with Karma
ng e2e                  # run end-to-end tests
```

You can also scaffold new features:

```bash
ng generate component my-component
ng generate service api/users
```

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Production Build

Create an optimized build for deployment:

```bash
npm run build          # alias for ng build --configuration=production
```

Artifacts are placed in `dist/user-registration/`. Serve them with any static HTTP server (e.g. Nginx, Apache) or integrate into a larger CI/CD pipeline.

> Remember to configure the API URL in `environment.prod.ts` for your production backend.

## Testing

### Unit Tests

```bash
npm run test           # ng test
```

Karma and Jasmine are used by default; results appear in the console and a browser window.

### End-to-End (E2E) Tests

```bash
npm run e2e            # ng e2e
```

No e2e framework is configured by default—add Protractor, Cypress, or Playwright if required.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

- [Angular Official Docs](https://angular.io/docs) – comprehensive guide on components, modules, and deployment.
- [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) – details on commands and schematics.
- [RxJS Documentation](https://rxjs.dev/) – used extensively for HTTP observables and reactive programming.

---

*This README supplements the auto-generated Angular CLI README by providing context on architecture and backend integration.*
