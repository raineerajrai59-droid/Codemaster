import { PGlite } from '@electric-sql/pglite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { env } from '../config/env.js';

const { Pool } = pg;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export interface QueryResult<T = Record<string, unknown>> {
  rows: T[];
  rowCount: number;
}

class DatabaseClient {
  private pool: pg.Pool | null = null;
  private pglite: PGlite | null = null;
  private mode: 'postgres' | 'pglite' = 'pglite';

  async init(customPgliteDir?: string): Promise<void> {
    if (env.databaseUrl && !customPgliteDir) {
      this.mode = 'postgres';
      this.pool = new Pool({ connectionString: env.databaseUrl });
      await this.pool.query('SELECT 1');
      console.log('[CodeMaster DB] Connected to external PostgreSQL via DATABASE_URL');
    } else {
      this.mode = 'pglite';
      const dataDir =
        customPgliteDir || path.resolve(__dirname, '../../data/codemaster-pg');
      await fs.mkdir(dataDir, { recursive: true });
      this.pglite = new PGlite(dataDir);
      await this.pglite.waitReady;
      console.log(`[CodeMaster DB] Connected to embedded PostgreSQL (PGlite) at ${dataDir}`);
    }

    const schemaPath = path.resolve(__dirname, 'schema.sql');
    const schemaSql = await fs.readFile(schemaPath, 'utf8');
    await this.exec(schemaSql);
  }

  async initInMemoryForTest(): Promise<void> {
    this.mode = 'pglite';
    this.pglite = new PGlite();
    await this.pglite.waitReady;
    const schemaPath = path.resolve(__dirname, 'schema.sql');
    const schemaSql = await fs.readFile(schemaPath, 'utf8');
    await this.exec(schemaSql);
  }

  getMode(): string {
    return this.mode;
  }

  async exec(sql: string): Promise<void> {
    if (this.mode === 'postgres' && this.pool) {
      await this.pool.query(sql);
      return;
    }
    if (this.pglite) {
      await this.pglite.exec(sql);
      return;
    }
    throw new Error('Database not initialized');
  }

  async query<T = Record<string, unknown>>(
    text: string,
    params: unknown[] = []
  ): Promise<QueryResult<T>> {
    if (this.mode === 'postgres' && this.pool) {
      const result = await this.pool.query(text, params);
      return {
        rows: result.rows as T[],
        rowCount: result.rowCount ?? result.rows.length
      };
    }
    if (this.pglite) {
      const result = await this.pglite.query<T>(text, params);
      return {
        rows: result.rows,
        rowCount: result.affectedRows ?? result.rows.length
      };
    }
    throw new Error('Database not initialized');
  }

  async close(): Promise<void> {
    if (this.pool) {
      await this.pool.end();
      this.pool = null;
    }
    if (this.pglite) {
      await this.pglite.close();
      this.pglite = null;
    }
  }
}

export const db = new DatabaseClient();
