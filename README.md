# LGPD Guide for Teachers

This project is an interactive and personalized guide on the General Data Protection Law (LGPD), developed for teaching activities using a Large Language Model (LLM).

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## About this Project

This project was developed by César Murilo da Silva Júnior as part of his master's dissertation research for the Master's in Computer Science degree at the Universidade Federal de Uberlândia (UFU), concluded in 2025.

The dissertation, titled "An Approach to data literacy through a personalized interactive LGPD guide using LLM for teaching activities", can be accessed at the following link:

https://repositorio.ufu.br/handle/123456789/45115

## API Key Configuration

### ChatGPT API

For the communication with ChatGPT to work, it is necessary to add an OpenAI API key to the environment files:

1. Open `src/environments/environment.ts` and `src/environments/environment.prod.ts`.
2. Fill in the `chatGptApiKey` property with your key.

    Example: `chatGptApiKey: "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxx"`

### Firebase

To host this project on Firebase Hosting and use Firebase services (like the Realtime Database), you need to create your own project on Firebase.

1.  Go to the Firebase console and create a new project.
2.  In your project, add a new web application.
3.  Firebase will provide a configuration object (`firebaseConfig`). Copy this object.
4.  In your code, open the following files:
    *   `src/environments/environment.ts`
    *   `src/environments/environment.prod.ts`
    *   `src/environments/environment.test.ts`
5.  Replace the content of the `firebase` object in each of these files with your project's configuration. It should look like the example below:

    ```typescript
    firebase: {
      apiKey: "<YOUR_API_KEY>",
      authDomain: "<YOUR_AUTH_DOMAIN>",
      // ...and so on
    }
    ```

#### Restoring Database Backup

The `db/backups` directory contains JSON backups of the Firebase Realtime Database. To restore a backup to your new Firebase project:

1.  In the Firebase console, go to the **Realtime Database** section.
2.  Click on the three-dot menu (⋮) at the top of the data viewer.
3.  Select **Import JSON**.
4.  Browse for one of the backup files located in the `db/backups` directory of this project and import it.

## Firebase Hosting

firebase deploy
firebase hosting:disable
