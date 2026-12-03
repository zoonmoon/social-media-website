import { databaseConnection, executeQuery } from '@/app/api/utils';

export const dynamic = 'force-dynamic';

export async function GET() {
  let connection;
  try {
    connection = await databaseConnection();
    const supporters = await executeQuery(connection, `
      SELECT
        supports.supported_by AS username,
        COALESCE(MAX(user_info.name), supports.supported_by) AS name
      FROM supports
      LEFT JOIN user_more_info AS user_info
        ON user_info.username = supports.supported_by
      WHERE supports.supported_by IS NOT NULL
        AND COALESCE(supports.is_payout_success, 1) = 1
        AND supports.amount > 0
      GROUP BY supports.supported_by
      ORDER BY SUM((supports.amount + 0.74) / 0.8151) DESC, MAX(supports.created_at) DESC
    `);

    return Response.json({ success: true, supporters });
  } catch (error) {
    console.error('Failed to load Tippers List:', error);
    return Response.json({ success: false, msg: 'Could not load Tippers List' }, { status: 500 });
  } finally {
    if (connection) connection.end();
  }
}
