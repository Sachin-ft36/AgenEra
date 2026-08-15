const BASE_URL = 'http://localhost:8000/api';

export interface FileNode {
  name: string;
  code: string;
}

export class WorkspaceManager {
  private static workspaceScope: string = 'day001';

  public static setWorkspaceScope(scope: string) {
    this.workspaceScope = scope;
  }
  
  public static getWorkspaceScope(): string {
    return this.workspaceScope;
  }

  public static async listFiles(): Promise<FileNode[]> {
    try {
      const res = await fetch(`${BASE_URL}/list-files?subjectId=${this.workspaceScope}`);
      if (!res.ok) throw new Error('Failed to fetch files');
      return await res.json();
    } catch (e) {
      console.error('WorkspaceManager listFiles error:', e);
      return [];
    }
  }

  public static async saveFile(filename: string, code: string): Promise<boolean> {
    try {
      const res = await fetch(`${BASE_URL}/save-file`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId: this.workspaceScope, filename, code })
      });
      return res.ok;
    } catch (e) {
      console.error('WorkspaceManager saveFile error:', e);
      return false;
    }
  }

  public static async deleteFile(filename: string): Promise<boolean> {
    try {
      const res = await fetch(`${BASE_URL}/delete-file`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId: this.workspaceScope, filename })
      });
      return res.ok;
    } catch (e) {
      console.error('WorkspaceManager deleteFile error:', e);
      return false;
    }
  }

  public static async createFolder(foldername: string): Promise<boolean> {
    try {
      const res = await fetch(`${BASE_URL}/create-folder`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId: this.workspaceScope, foldername })
      });
      return res.ok;
    } catch (e) {
      console.error('WorkspaceManager createFolder error:', e);
      return false;
    }
  }

  public static async runQuery(query: string, dbName: string = 'school.db'): Promise<{ results?: any[]; error?: string }> {
    try {
      const res = await fetch(`${BASE_URL}/run-query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId: this.workspaceScope, query, dbName })
      });
      return await res.json();
    } catch (e: any) {
      console.error('WorkspaceManager runQuery error:', e);
      return { error: e.message };
    }
  }
}
