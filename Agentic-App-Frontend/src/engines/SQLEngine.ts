import { WorkspaceManager } from '../services/WorkspaceManager';

export interface SQLColumn {
  name: string;
  type: string;
}

export interface SQLTable {
  name: string;
  columns: SQLColumn[];
  rows: Record<string, any>[];
}

class SQLEngineImpl {
  public currentDatasetId: string = 'ecommerce';

  public async getTables(): Promise<SQLTable[]> {
    // Fetch tables from SQLite
    const res = await WorkspaceManager.runQuery("SELECT name FROM sqlite_master WHERE type='table';");
    if (!res.results) return [];

    const tableNames = res.results.map(r => r.name).filter(n => n !== 'sqlite_sequence');
    const tables: SQLTable[] = [];

    for (const name of tableNames) {
      const infoRes = await WorkspaceManager.runQuery(`PRAGMA table_info(${name});`);
      const columns = (infoRes.results || []).map(c => ({
        name: c.name,
        type: c.pk ? `${c.type} (PK)` : c.type
      }));
      
      const rowsRes = await WorkspaceManager.runQuery(`SELECT * FROM ${name} LIMIT 50;`);
      tables.push({
        name,
        columns,
        rows: rowsRes.results || []
      });
    }

    return tables;
  }

  public async execute(rawQuery: string): Promise<{ rows: any[]; timeMs: number; error: string | null }> {
    const startTime = performance.now();
    const res = await WorkspaceManager.runQuery(rawQuery);
    const timeMs = Math.round(performance.now() - startTime);

    if (res.error) {
      return { rows: [], timeMs, error: res.error };
    }
    return { rows: res.results || [], timeMs, error: null };
  }

  public async loadDataset(datasetId: string) {
    this.currentDatasetId = datasetId;
    
    // Default seed scripts
    let script = "";
    if (datasetId === 'school_analytics') {
      script = `
        DROP TABLE IF EXISTS students;
        DROP TABLE IF EXISTS courses;
        CREATE TABLE students (student_id INTEGER PRIMARY KEY, name TEXT, course_id INTEGER, mathematics_marks INTEGER);
        CREATE TABLE courses (course_id INTEGER PRIMARY KEY, course TEXT);
        INSERT INTO students VALUES (1, 'Sachin Sharma', 101, 95), (2, 'Rahul', 102, 85);
        INSERT INTO courses VALUES (101, 'Python'), (102, 'SQL');
      `;
    } else {
      script = `
        DROP TABLE IF EXISTS users;
        CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT);
        INSERT INTO users VALUES (1, 'Sachin', 'Admin'), (2, 'Amit', 'User');
      `;
    }

    const queries = script.split(';').filter(q => q.trim().length > 0);
    for (const q of queries) {
      await WorkspaceManager.runQuery(q);
    }
  }
  public async importCSV(rawTableName: string, csvText: string): Promise<{ success: boolean; rowCount: number; message: string }> {
    const cleanTableName = rawTableName.toLowerCase().replace(/[^a-z0-9_]/g, '_').trim() || 'custom_table';
    const lines = csvText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length < 2) {
      return { success: false, rowCount: 0, message: 'CSV file must contain a header row and at least 1 row of data.' };
    }

    const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, '').replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase());
    const sampleRow = lines[1].split(',').map(v => v.trim());
    
    let createQuery = `DROP TABLE IF EXISTS ${cleanTableName}; CREATE TABLE ${cleanTableName} (`;
    const colDefs = headers.map((h, i) => {
       const isNum = !isNaN(Number(sampleRow[i])) && sampleRow[i] !== '';
       return `${h} ${isNum ? 'INTEGER' : 'TEXT'}`;
    });
    createQuery += colDefs.join(', ') + ');';

    await WorkspaceManager.runQuery(createQuery);

    // Batch insert
    const insertPrefix = `INSERT INTO ${cleanTableName} (${headers.join(', ')}) VALUES `;
    let valuesBlocks = [];
    
    for (let i = 1; i < lines.length; i++) {
      const rawVals = lines[i].split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
      if (rawVals.length === headers.length) {
        const valStr = rawVals.map(v => !isNaN(Number(v)) && v !== '' ? Number(v) : `'${v.replace(/'/g, "''")}'`).join(', ');
        valuesBlocks.push(`(${valStr})`);
      }
    }

    if (valuesBlocks.length > 0) {
      // Chunking if too large
      for(let i=0; i<valuesBlocks.length; i+=100) {
        const chunk = valuesBlocks.slice(i, i+100);
        await WorkspaceManager.runQuery(insertPrefix + chunk.join(', ') + ';');
      }
    }

    return { 
      success: true, 
      rowCount: valuesBlocks.length, 
      message: `Successfully imported ${valuesBlocks.length} rows into '${cleanTableName}' table!` 
    };
  }
}

export const SQLEngine = new SQLEngineImpl();
