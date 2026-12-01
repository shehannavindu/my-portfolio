import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev (npm run dev) වලදී http://localhost:5173/ වලින් open වෙනවා.
// Build/deploy වලදී විතරක් repo නම යොදනවා. Repo නම වෙනස් නම් මෙතන වෙනස් කරන්න.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === "build" ? "/my-portfolio/" : "/",
}));
