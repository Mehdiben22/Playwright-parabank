// src/utils/env.ts
import 'dotenv/config';

function required(name: string): string {
  const v = process.env[name]?.trim();
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

export const env = {
  baseUrl: required('BASE_URL'),
  username: required('USERNAME'),
  password: required('PASSWORD'),
};
