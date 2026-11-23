# Prepare Mini App for Google Play

This project keeps the current Vite/React website and adds an Android wrapper with Capacitor. The Android app loads the same compiled `dist` files and uses the existing Supabase project; no remote website is loaded into the WebView. Android cleartext HTTP is disabled, and the Supabase URL must use HTTPS (except localhost during local development).

## Before you start

- Install Node.js 22 or newer and Android Studio 2025.2.1 or newer.
- In Android Studio's **SDK Manager**, install Android SDK Platform 36, Android SDK Build-Tools, Platform-Tools, and Command-line Tools. Create an emulator or connect an Android phone with USB debugging enabled.
- Android Studio supplies the JDK required by Gradle.
- Keep the application ID `com.miniapp.mobile` if you want to use the ID already configured here. Check it is available for your Play Console account before publishing; once published, the ID cannot be changed for app updates.

## Export from Bolt and build locally

1. In Bolt, export/download the project as a ZIP or push it to your GitHub repository. Extract/clone the complete project on Windows. Do not copy only `src`; keep `package.json`, `package-lock.json`, `capacitor.config.ts`, `android`, `assets`, and the other project files together.
2. Open **PowerShell** in the project folder. If using this workspace:

   ```powershell
   Set-Location D:\mini_app
   ```

   If you cloned the GitHub repository instead, `Set-Location` to that clone's folder.
3. Install dependencies and prepare local environment values. This app needs the existing Vite variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`; place them in a local `.env` file in the project root (or configure them in your build environment). Use the existing HTTPS Supabase project URL and its **anon/publishable** key. Never put a Supabase service-role key in a client app or commit `.env`.
4. Run these commands:

   ```powershell
   npm.cmd install
   npm.cmd run typecheck
   npm.cmd run android:sync
   npm.cmd run android:open
   ```

   `android:sync` builds the web app, copies it into the native project, and syncs Capacitor plugins. Whenever web code or dependencies change, run it again before opening/building Android.
5. In Android Studio, wait for Gradle sync. Select an emulator or connected phone and press **Run** to check the app. Alternatively, from PowerShell run:

   ```powershell
   npm.cmd run android:run
   ```

The site still runs as a normal web app with `npm.cmd run dev` and can still be deployed using its existing web hosting flow. Capacitor's native app keeps the web bundle inside the APK/AAB, shows a connection warning when the device is offline, and handles Android Back by dismissing the booking sheet, returning from a listing, navigating to Home, then exiting from Home. The splash screen and launcher icon are generated from `assets\logo.png`.

## Generate a signed Android App Bundle

1. In Android Studio, choose **Build > Generate Signed Bundle / APK**.
2. Select **Android App Bundle**, then **Next**.
3. Choose the `app` module. Click **Create new** beside Key store path to create an upload keystore. Save the keystore somewhere safe outside the project folder, and save its passwords and alias in a password manager. Do not commit or share the keystore.
4. Select the `release` build variant and finish the wizard. For the first Play release, opt into **Play App Signing** when prompted. Google keeps the app signing key; you sign future bundles with the upload key.
5. The signed bundle is normally created at:

   ```text
   android\app\build\outputs\bundle\release\app-release.aab
   ```

6. In Google Play Console, create the app, enroll in Play App Signing, upload the `.aab` to an internal testing release first, and test the installed Play build. Complete the store listing and all Play Console declarations before production rollout.

The Android project currently targets API 36, the required target for new Play apps on and after August 31, 2026. Capacitor's Android minimum SDK is configured as API 24. Before each future update, increase `versionCode` in `android/app/build.gradle`, update `versionName`, run `npm.cmd run android:sync`, and generate a new signed bundle.

## Google Play submission items to prepare

- Signed Android App Bundle: `app-release.aab`.
- Store listing name, short and full descriptions, support email, and public privacy-policy URL.
- Store listing graphic assets requested by Play Console, including app icon, feature graphic, and phone screenshots.
- App access instructions for reviewers if any feature requires an account; provide a working review account where applicable.
- Play Console content rating, target audience, Data safety, ads, and app access declarations, answered accurately for the app and its Supabase data flows.
- Your upload keystore file, alias, and passwords stored securely for future updates. Keep a protected backup.

Do not upload `.env`, source maps containing secrets, `key.properties`, or the keystore. The app's public Supabase anon key is expected to be present in a client build; protect data with correct Supabase Row Level Security policies.

## Main files

- `capacitor.config.ts`: native app name, package ID, bundled web directory, splash configuration, and secure WebView settings.
- `android/`: generated Android Studio project.
- `assets/logo.png`: source used to generate Android launcher/splash images. Replace it with your final square brand icon and regenerate resources with `npx.cmd capacitor-assets generate --android --iconBackgroundColor "#f8f5f0" --splashBackgroundColor "#f8f5f0"`.
- `src/App.tsx`: native network status and Android Back behavior.
- `src/lib/supabase.ts`: validates required Supabase settings and requires HTTPS outside local development.

Changing the app ID after uploading to Play creates a different Play app. Verify the final ID before your first release.
