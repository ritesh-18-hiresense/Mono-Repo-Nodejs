import { Request, Response } from 'express';
import { DbAccess } from '@hiresense/common/db';

export async function getEmail(request: Request, response: Response): Promise<void> {
    const id = String(request.query.id ?? '');

    if (!id) {
        response.status(400).json({ error: 'Query param "id" is required' });
        return;
    }

    try {
        const user = await DbAccess.getUserEmail(id);

        response.json({
            ...user,
            server: 'express',
        });
    } catch (error) {
        console.error(error);
        response.status(500).json({ error: 'Internal server error' });
    }
}
