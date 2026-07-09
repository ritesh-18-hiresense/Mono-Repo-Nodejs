import { FastifyRequest, FastifyReply } from 'fastify';
import { DbAccess } from '@hiresense/common/db';

export async function getEmail(
    request: FastifyRequest<{ Querystring: { id: string } }>,
    reply: FastifyReply
): Promise<void> {
    const id = request.query.id;

    if (!id) {
        reply.code(400).send({ error: 'Query param "id" is required' });
        return;
    }

    try {
        const user = await DbAccess.getUserEmail(id);

        reply.send({
            ...user,
            server: 'fastify',
        });
    } catch (error) {
        request.log.error(error);
        reply.code(500).send({ error: 'Internal server error' });
    }
}
