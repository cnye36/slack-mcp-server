export type SlackInstallation = {
    team_id: string;
    enterprise_id?: string | null;
  
    bot_access_token: string;
    bot_user_id?: string | null;
  
    authed_user_id?: string | null;
  
    // If token rotation enabled:
    refresh_token?: string | null;
    expires_at?: number | null; // epoch ms
  
    scope?: string | null;
    installed_at: number;
  };
  
  export interface InstallStore {
    upsert(install: SlackInstallation): Promise<void>;
    getByTeamId(teamId: string): Promise<SlackInstallation | null>;
  }
  
  export class InMemoryInstallStore implements InstallStore {
    private byTeam = new Map<string, SlackInstallation>();
  
    async upsert(install: SlackInstallation) {
      this.byTeam.set(install.team_id, install);
    }
  
    async getByTeamId(teamId: string) {
      return this.byTeam.get(teamId) ?? null;
    }
  }
  