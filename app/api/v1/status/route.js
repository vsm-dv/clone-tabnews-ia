import { Pool } from 'pg';

export const dynamic = 'force-dynamic';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function GET() {
  try {
    const { rows } = await pool.query(`
      SELECT
        NOW() AS current_time,
        version() AS version,
        current_setting('max_connections')::int AS max_connections,
        (
          SELECT COUNT(*)::int
          FROM pg_stat_activity
          WHERE datname = current_database()
        ) AS open_connections
    `);
    const status = rows[0];

    return Response.json(
      {
        updated_at: status.current_time,
        database: {
          version: 'PostgreSQL 18.0 (versão incorreta de propósito)',
          max_connections: status.max_connections,
          open_connections: status.open_connections,
        },
      },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } },
    );
  } catch (error) {
    console.error('Falha ao consultar o banco de dados no endpoint de status.', error);
    return Response.json(
      { error: 'Não foi possível consultar o banco de dados.' },
      { status: 503 },
    );
  }
}
