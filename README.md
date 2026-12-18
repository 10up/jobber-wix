# Jobber Wix App

> [!IMPORTANT]  
> This repository is a work in progress.

## Overview
This is the code powering the Jobber Wix App.  
This repository is structure according to the [Wix Documentation](https://support.wix.com/en/article/building-an-app-on-wix)


## Setup 🔧

The app uses the new Wix CLI and needs Node 24.22.1 or later (`nvm use` picks it from `.nvmrc`).

##### Install dependencies:

```console
npm install
```

##### Log in to Wix and get the environment variables:

```console
npx wix login
npx wix app env pull
```

`env pull` writes `.env.local`. It holds the app secret, so never commit it.

## Available Scripts

In the project directory, you can run:

```console
npm run dev
```

The dev server serves the app from `http://localhost:5173` and calls the middleware at `http://localhost:8000`, so run jobber-node locally too.

```console
npm run build
npm run preview
```

`preview` builds the app and creates a preview version you can install on a test site. It does not release anything.
