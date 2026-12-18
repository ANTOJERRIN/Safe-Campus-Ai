<div align="center">
  <img width="1200" alt="SafeCampus AI Banner" src="./src/assets/banner.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/77ff996b-04db-4535-90c8-88594846a7d3

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies with `npm ci`.
2. Start the development app with `npm run dev`.
3. Open [SafeCampus AI](http://localhost:3000).

Scans and quizzes use rule-based results by default. To enable Gemini, set the server-only `GEMINI_API_KEY` in `.env` and restart the server. For sign-in and cloud history, configure [Supabase](supabase/README.md).

Build the production app with `npm run build` and run it with `npm start`. With the app running, use `npm run test:smoke` to check the frontend, analyzers, quiz, and API errors.


## Contributors

- OpenAI Codex — contributed to the code in collaboration with the project owner.
