var _a;
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
var repository = (_a = process.env.GITHUB_REPOSITORY) === null || _a === void 0 ? void 0 : _a.split("/")[1];
export default defineConfig(function (_a) {
    var command = _a.command;
    return ({
        base: command === "serve" ? "/" : repository ? "/".concat(repository, "/") : "/",
        plugins: [react()]
    });
});
