import { query } from '../../infra/database.ts';

export interface Status {
  updated_at: string;
  dependencies: {
    database: {
      version: string;
      max_connections: number;
      opened_connections: number;
    };
  };
}

export async function getStatus(): Promise<Status> {
  const updatedAt = new Date().toISOString();

  const versionResult = await query<{ server_version: string }>({
    text: 'SHOW server_version;',
  });
  const maxConnectionsResult = await query<{ max_connections: string }>({
    text: 'SHOW max_connections;',
  });
  const openedConnectionsResult = await query<{ count: number }>({
    text: 'SELECT COUNT(*)::int AS count FROM pg_stat_activity WHERE datname = $1;',
    values: [process.env['POSTGRES_DB']],
  });

  return {
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: versionResult.rows[0].server_version,
        max_connections: Number.parseInt(maxConnectionsResult.rows[0].max_connections, 10),
        opened_connections: openedConnectionsResult.rows[0].count,
      },
    },
  };
}
