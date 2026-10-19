import { databaseConnection, executeQuery, getLoggedInUsername } from '@/app/api/utils'

export async function GET(request) {

    const { searchParams } = new URL(request.url)
    const sq = (searchParams.get('query') || '').trim()

    const { username: loggedInUsername } = getLoggedInUsername()

    let connection

    try {
        if (!sq) {
            return new Response(JSON.stringify({ success: true, suggestions: [], artists: [], posts: [] }), {
                headers: { "Content-Type": "application/json" },
                status: 200
            })
        }

        connection = await databaseConnection()

        const searchPattern = connection.escape(`%${sq}%`)
        const safeUsername = connection.escape(loggedInUsername || 'unknown')

        const artistQuery = `
            SELECT DISTINCT
                u.username,
                m.name,
                m.profile_pic_src
            FROM users u
            INNER JOIN user_more_info m 
                ON u.username = m.username
            WHERE 
                u.username != ${safeUsername}
                AND (
                    u.username LIKE ${searchPattern}
                    OR m.name LIKE ${searchPattern}
                )
            ORDER BY m.name ASC
            LIMIT 50
        `

        const postQuery = `
            SELECT
                p.id,
                p.caption,
                p.username,
                COALESCE(NULLIF(m.name, ''), p.username) AS posted_by_name,
                m.profile_pic_src,
                p.thumbnail
            FROM posts p
            LEFT JOIN user_more_info m
                ON p.username = m.username
            WHERE p.caption LIKE ${searchPattern}
            ORDER BY p.posted_at DESC
            LIMIT 50
        `

        const artists = await executeQuery(connection, artistQuery)
        const posts = await executeQuery(connection, postQuery)

        return new Response(JSON.stringify({ success: true, suggestions: artists, artists, posts }), {
            headers: { "Content-Type": "application/json" },
            status: 200
        })

    } catch (error) {

        return new Response(JSON.stringify({ success: false, msg: error.message }), {
            headers: { "Content-Type": "application/json" },
            status: 500
        })

    } finally {
        if (connection) {
            try {
                await connection.end()
            } catch (err) {
                console.error("Error closing DB connection:", err)
            }
        }
    }
}