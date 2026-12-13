// Base URL of the backend.
// - Locally: json-server on port 3001 (npm run server).
// - Deployed: VITE_API_URL is set in Vercel to the Render URL.
// Vite copies VITE_ variables into the code when the app is BUILT,
// so changing one later requires a redeploy.
const configuredUrl = import.meta.env.VITE_API_URL;

// Strip trailing slashes so `${API_URL}/coffee` never contains "//".
export const API_URL = (configuredUrl || "http://localhost:3001").replace(/\/+$/, "");
