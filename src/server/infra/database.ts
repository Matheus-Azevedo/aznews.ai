import pg from 'pg';

export async function query<Row extends pg.QueryResultRow>(
  queryConfig: pg.QueryConfig,
): Promise<pg.QueryResult<Row>> {
  const client = new pg.Client({ connectionString: process.env['DATABASE_URL'] });

  await client.connect();
  try {
    return await client.query<Row>(queryConfig);
  } finally {
    await client.end();
  }
}
