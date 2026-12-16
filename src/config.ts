import { readFileSync } from 'node:fs';

export interface AppConfig {
  port: number;
  storageConn: string;
}

type Env = Record<string, string | undefined>;

// "env:NAME" in config/default.json means: read the value from the environment.
export function loadConfig(env: Env, file = 'config/default.json'): AppConfig {
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  const conn: string = raw.storage.conn;
  return {
    port: raw.app.port,
    storageConn: conn.startsWith('env:') ? String(env[conn.slice(4)]) : conn,
  };
}
