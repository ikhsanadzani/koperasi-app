import { redirect, type Handle } from '@sveltejs/kit';
import { eq, and, gt } from 'drizzle-orm';                                  
import { db } from '$lib/server/db';
import { sessions, users } from '$lib/server/db/schema';

export const handle: Handle = async ({ event, resolve }) => {               
    const sessionId = event.cookies.get('session');
    event.locals.user = null;

    if (sessionId) {
        const [row] = await db
            .select({ id: users.id, username: users.username })
            .from(sessions)
            .innerJoin(users, eq(sessions.userId, users.id))
            .where(and(eq(sessions.id, sessionId), gt(sessions.expiresAt,
            new Date())));

        if (row) {
            event.locals.user = row;
        } else {
            event.cookies.delete('session', { path: '/' });
        }
    }

    if (!event.locals.user && event.url.pathname !== '/login') {
        throw redirect(303, '/login');
    }

    return resolve(event);
};