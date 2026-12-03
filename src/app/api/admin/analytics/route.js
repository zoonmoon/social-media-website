import { databaseConnection, executeQuery, isAdmin } from '@/app/api/utils';

export const dynamic = 'force-dynamic';

const recentActivityQuery = `
  SELECT username, activity_at, activity_type FROM (
    SELECT username, posted_at AS activity_at, 'artwork' AS activity_type
    FROM posts
    WHERE posted_at >= NOW() - INTERVAL 30 DAY
    UNION ALL
    SELECT username, created_at AS activity_at, 'comment' AS activity_type
    FROM post_comments
    WHERE created_at >= NOW() - INTERVAL 30 DAY
    UNION ALL
    SELECT viewer AS username, viewed_at AS activity_at, 'profile_view' AS activity_type
    FROM profile_views
    WHERE viewed_at >= NOW() - INTERVAL 30 DAY
    UNION ALL
    SELECT username, viewed_at AS activity_at, 'post_view' AS activity_type
    FROM post_views
    WHERE viewed_at >= NOW() - INTERVAL 30 DAY
  ) AS recent_activity
`;

export async function GET() {
  if (!isAdmin()) {
    return Response.json({ success: false, msg: 'Not authorized' }, { status: 403 });
  }

  let connection;
  try {
    connection = await databaseConnection();

    const [
      [memberTotals],
      [artworkTotals],
      [activeArtistTotals],
      [visitorTotals],
      [tipTotals],
      [activeMemberTotals],
      activeMembers,
      dailyArtworks,
      dailyViews,
      dailyArtistEarnings,
    ] = await Promise.all([
      executeQuery(connection, `
        SELECT COUNT(*) AS total_members
        FROM users
      `),
      executeQuery(connection, `
        SELECT
          COUNT(*) AS total_artworks,
          SUM(CASE WHEN posted_at >= NOW() - INTERVAL 30 DAY THEN 1 ELSE 0 END) AS artworks_last_30_days
        FROM posts
      `),
      executeQuery(connection, `
        SELECT COUNT(DISTINCT username) AS active_artists
        FROM posts
        WHERE posted_at >= NOW() - INTERVAL 30 DAY
      `),
      executeQuery(connection, `
        SELECT
          COUNT(*) AS unique_viewers,
          SUM(CASE WHEN view_count > 1 THEN 1 ELSE 0 END) AS returning_viewers
        FROM (
          SELECT username, COUNT(*) AS view_count
          FROM (
            SELECT viewer AS username FROM profile_views
            UNION ALL
            SELECT username FROM post_views
          ) AS tracked_views
          GROUP BY username
        ) AS viewer_counts
      `),
      executeQuery(connection, `
        SELECT
          COUNT(*) AS successful_tips,
          COUNT(DISTINCT supported_by) AS unique_tippers,
          COUNT(DISTINCT supported_to) AS unique_recipients,
          COALESCE(SUM((amount + 0.74) / 0.8151), 0) AS estimated_gross_tips,
          COALESCE(SUM(amount), 0) AS artist_earnings,
          COALESCE(SUM(((amount + 0.74) / 0.8151) * 0.15), 0) AS artyxpress_commission,
          COALESCE(SUM((((amount + 0.74) / 0.8151) * 0.0349) + 0.74), 0) AS estimated_paypal_and_payout_fees
        FROM supports
        WHERE COALESCE(is_payout_success, 1) = 1
          AND amount > 0
      `),
      executeQuery(connection, `
        SELECT COUNT(DISTINCT username) AS active_members
        FROM (${recentActivityQuery}) AS recent_active_members
      `),
      executeQuery(connection, `
        SELECT
          activity.username,
          COALESCE(user_info.name, activity.username) AS name,
          MAX(activity.activity_at) AS last_active_at,
          COUNT(*) AS recent_activity_count,
          MAX(CASE WHEN activity.activity_type = 'artwork' THEN 1 ELSE 0 END) AS posted_artwork
        FROM (${recentActivityQuery}) AS activity
        INNER JOIN users ON users.username = activity.username
        LEFT JOIN user_more_info AS user_info ON user_info.username = activity.username
        GROUP BY activity.username, user_info.name
        ORDER BY last_active_at DESC
        LIMIT 50
      `),
      executeQuery(connection, `
        SELECT DATE(posted_at) AS date, COUNT(*) AS value
        FROM posts
        WHERE posted_at >= CURDATE() - INTERVAL 13 DAY
        GROUP BY DATE(posted_at)
        ORDER BY DATE(posted_at)
      `),
      executeQuery(connection, `
        SELECT DATE(viewed_at) AS date, COUNT(*) AS value
        FROM (
          SELECT viewed_at FROM profile_views
          WHERE viewed_at >= CURDATE() - INTERVAL 13 DAY
          UNION ALL
          SELECT viewed_at FROM post_views
          WHERE viewed_at >= CURDATE() - INTERVAL 13 DAY
        ) AS tracked_views
        GROUP BY DATE(viewed_at)
        ORDER BY DATE(viewed_at)
      `),
      executeQuery(connection, `
        SELECT DATE(created_at) AS date, SUM(amount) AS value
        FROM supports
        WHERE COALESCE(is_payout_success, 1) = 1
          AND amount > 0
          AND created_at >= CURDATE() - INTERVAL 13 DAY
        GROUP BY DATE(created_at)
        ORDER BY DATE(created_at)
      `),
    ]);

    const formatTrend = (rows) => rows.map((row) => ({
      date: row.date instanceof Date ? row.date.toISOString().slice(0, 10) : String(row.date).slice(0, 10),
      value: Number(row.value || 0),
    }));

    return Response.json({
      success: true,
      metrics: {
        ...memberTotals,
        ...artworkTotals,
        ...activeArtistTotals,
        ...visitorTotals,
        ...tipTotals,
        ...activeMemberTotals,
      },
      activeMembers,
      trends: {
        artworks: formatTrend(dailyArtworks),
        views: formatTrend(dailyViews),
        artistEarnings: formatTrend(dailyArtistEarnings),
      },
    });
  } catch (error) {
    console.error('Failed to load admin analytics:', error);
    return Response.json({ success: false, msg: 'Could not load analytics' }, { status: 500 });
  } finally {
    if (connection) connection.end();
  }
}
