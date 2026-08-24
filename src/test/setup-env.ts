/**
 * Loads .env (or .env.test when present) into process.env so integration
 * tests can reach the same Postgres the app uses. Plain-JS parser — no extra
 * dependency; existing env vars always win.
 */
import { existsSync, readFileSync } from "node:fs";

const envFile = existsSync(".env.test") ? ".env.test" : ".env";

if (existsSync(envFile)) {
  for (const rawLine of readFileSync(envFile, "utf8").split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    if (key in process.env) continue;
    let value = rawValue.trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}
