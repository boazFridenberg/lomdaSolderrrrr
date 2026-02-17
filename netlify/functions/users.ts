import { neon } from '@netlify/neon';

export const handler = async (event: any) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const { name, idNumber } = JSON.parse(event.body);

        if (!name || !idNumber) {
            return {
                statusCode: 400,
                body: JSON.stringify({ message: 'Missing required fields' }),
            };
        }

        const sql = neon();

        // Insert user into Postgres
        await sql`
            INSERT INTO users (name, id_number)
            VALUES (${name}, ${idNumber})
        `;

        return {
            statusCode: 201,
            body: JSON.stringify({ message: 'User data saved successfully' }),
        };
    } catch (error) {
        console.error('Error saving user data:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'Internal Server Error' }),
        };
    }
};
