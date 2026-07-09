import Fastify from 'fastify';
import { getEmail } from './user.controller.js';

const fastify = Fastify({ logger: true });

fastify.get('/user/getemail', getEmail);

try {
    await fastify.listen({ port: 3001, host: '0.0.0.0' });
} catch (err) {
    fastify.log.error(err);
    process.exit(1);
}
