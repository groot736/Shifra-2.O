# Shifra · Voice assistant

**[Open the interactive demo ↗](https://groot736.github.io/groot736/shifra/)**

Try spoken and typed commands for notes, arithmetic, time and date without an API key.

A React assistant that accepts spoken commands, displays responses and reads replies aloud. Users can choose a language and voice, revisit conversations and change their display preferences.

[Frontend preview](https://3shifra2o.vercel.app) · [Command list](src/components/CommandList.jsx) · [Voice controls](src/components/VoiceSelector.jsx) · [Setup guide](SETUP_GUIDE.md)

![Shifra voice assistant interface](assets/Demo.png)

## From microphone to reply

- **Input.** [The app context](src/context/UserContext.jsx) uses the browser’s speech recognition interface. Choose a browser with `SpeechRecognition` or `webkitSpeechRecognition` support and grant microphone permission when testing voice input.
- **Response.** [The Gemini client](src/gemini.js) handles prompts and response errors. AI requests depend on an internet connection and a configured provider.
- **Playback.** Browser speech synthesis reads replies. Available voices vary across devices.
- **Preferences.** Theme, language, voice and conversation history are stored in the browser’s local storage. Clear history before leaving a shared computer.

## Run locally

Use Node.js with npm. Start with a local development checkout.

```sh
git clone https://github.com/groot736/Shifra-2.O.git
cd Shifra-2.O
npm ci
npm run dev
```

Open the localhost address printed by Vite. Check the language selector, microphone controls and history sidebar. The AI response path requires `VITE_GOOGLE_API_KEY` in a local `.env.local` file. Restart Vite after changing the configuration.

**Deployment boundary** — The current integration runs in the browser. A value assigned to a `VITE_` variable is visible to the client. Keep private provider credentials on a backend before deploying AI requests publicly. Avoid sensitive prompts during testing.

## Development checks

- `npm run lint` checks the source with ESLint.
- `npm run build` creates the frontend bundle.
- `npm run preview` serves the local build.

For a manual check, change the voice and theme, reload, and verify that both selections persist. Try cancelling speech while a response is playing.

[Subhadeep Mondal](https://github.com/groot736)
