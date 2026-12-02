import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const entry = path.resolve(process.argv[2] ?? ".next/standalone/server.js");

if (!existsSync(entry)) {
  console.error(`[start-standalone] ${entry} not found. Run \`npm run build\` first.`);
  process.exit(1);
}

const env = { ...process.env };
env.NODE_ENV ||= "production";
env.HOSTNAME ||= "0.0.0.0";
env.PORT ||= "3000";

const child = spawn(process.execPath, [entry], { stdio: "inherit", env });

child.on("error", (error) => {
  console.error("[start-standalone]", error);
  process.exit(1);
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
