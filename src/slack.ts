import { WebClient } from "@slack/web-api";

export type SlackConfig = {
  token: string;
};

export function createSlackClient(cfg: SlackConfig) {
  return new WebClient(cfg.token);
}

export async function assertSlackAuth(client: WebClient) {
  // Validates token early; throws if invalid.
  await client.auth.test();
}
