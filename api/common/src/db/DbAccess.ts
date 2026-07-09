import pg from 'pg';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootEnvPath = path.resolve(__dirname, '../../../../.env');

dotenv.config({ path: rootEnvPath });

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    database: process.env.DB_NAME ?? 'postgres',
    user: process.env.DB_USER ?? 'postgres',
    password: process.env.DB_PASSWORD ?? 'postgres',
});

export class DbAccess {
    static async getUserEmail(userId: string): Promise<{ id: string; email: string | null }> {
        const result = await pool.query<{ email: string }>(
            'SELECT email FROM users WHERE id = $1',
            [userId]
        );

        return {
            id: userId,
            email: result.rows[0]?.email ?? null,
        };
    }
}
