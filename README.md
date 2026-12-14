# Doctus AI

Premium responsive AI-video studio starter for Web + Android (Capacitor).

## Included
- Responsive premium dashboard
- Text-to-video, image-to-video, and AI-story creation modes
- Prompt composer, aspect ratio, duration, visual style, quality controls
- Local demo generation history
- Asset picker and backend endpoint setting
- Node API adapter skeleton with health endpoint
- Capacitor Android configuration

## Run the web app
Requires Node.js 20+.

```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build for web
```bash
npm run build
```
Deploy the generated `dist/` folder to a static hosting provider.

## Android project
Install Android Studio and the Android SDK first.

```bash
npm install
npm run android:add
npm run android:sync
npm run android:open
```
In Android Studio, build a debug APK from **Build > Build Bundle(s) / APK(s) > Build APK(s)**. For Play Store release, configure signing and app metadata.

## Enable real AI video generation
The UI demo does not render a real video by itself. Connect a video provider that offers an API and permits your intended use.

1. Deploy the Node backend on a server with HTTPS.
2. Set `VIDEO_API_URL` and `VIDEO_API_KEY` as server environment variables.
3. Implement the provider-specific authenticated request in `server/index.js`. Providers have different request, job polling, and output URL formats.
4. Configure the deployed `/api/generate` endpoint in Settings.
5. Implement the long-form orchestrator: script generation → storyboard → scene prompts → video clip generation → continuity checks → voiceover/music → subtitles → timeline assembly → MP4 export. Use a job queue and persist job status so 1–15 minute projects can render asynchronously.
5. Add job-status polling, secure upload handling, rate limits, user authentication, billing/credits, moderation, and storage before public launch.

**Security:** Never put provider API keys in `src/`, frontend environment variables, or a mobile app bundle. Mobile/web clients should call your secured backend.

## Important production work still required
- Select a video generation provider and model
- Complete provider adapter and async job polling
- Cloud object storage for uploads and generated MP4 files
- User accounts, database, credits, billing and abuse prevention
- Privacy policy, terms, moderation and operational monitoring
