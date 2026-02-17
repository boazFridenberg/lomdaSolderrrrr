import { neon } from '@netlify/neon';

export const handler = async (event: any) => {
    if (event.httpMethod !== 'GET') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const authHeader = event.headers.authorization;

        if (authHeader !== 'Bearer admin-authenticated') {
            return {
                statusCode: 403,
                body: JSON.stringify({ message: 'Unauthorized' }),
            };
        }

        const sql = neon();

        // Fetch users from Postgres
        const result = await sql`
            SELECT id, name, id_number, timestamp 
            FROM users 
            ORDER BY timestamp DESC
        `;

        // Map results to match the frontend expectations (MongoDB-like _id)
        const users = result.map(u => ({
            _id: u.id.toString(),
            name: u.name,
            idNumber: u.id_number,
            timestamp: u.timestamp
        }));

        return {
            statusCode: 200,
            body: JSON.stringify({ users }),
        };
    } catch (error) {
        console.error('Error fetching users:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'Internal Server Error' }),
        };
    }
};
