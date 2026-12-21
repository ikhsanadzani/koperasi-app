import { redirect, type Handle } from '@sveltejs/kit';                      
import { eq, and, gt } from 'drizzle-orm';                                  
import { db } from '$lib/server/db';                                        
import { sessions, users } from '$lib/server/db/schema'; 
import { resolve } from '$app/paths';

export const handle: Handle = async ({ event, resolve}) => {
    const sessionId = event.cookies.get('session');
    event.locals.users = null;

    if (sessionId) {
        const [row] = await db
            .select({ id: users_id, username: users.username })

            .from(sessions)

            .innerJoin(users, eq(sessions.userId, users.id))    

            .where(and(eq(session.id, sessionId), gt(session.expiresAt, new Date())))

            if (row) {
                event.locals.user = row;
            } else {
                event.cookies.delete('session', {path: 'path'});
            }
    }
}