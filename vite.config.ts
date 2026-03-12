import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];

export default defineConfig(({ command }) => ({
  base: command === "serve" ? "/" : repository ? `/${repository}/` : "/",
  plugins: [react()]
}));
