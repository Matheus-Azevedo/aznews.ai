import pg from 'pg';

export async function query<Row extends pg.QueryResultRow>(
  queryConfig: pg.QueryConfig,
): Promise<pg.QueryResult<Row>> {
  const client = new pg.Client({
    host: process.env['POSTGRES_HOST'],
    port: Number(process.env['POSTGRES_PORT']),
    database: process.env['POSTGRES_DB'],
    user: process.env['POSTGRES_USER'],
    password: process.env['POSTGRES_PASSWORD'],
  });

  await client.connect();
  try {
    return await client.query<Row>(queryConfig);
  } finally {
    await client.end();
  }
}
