import { pgTable, serial, varchar, integer, numeric, pgEnum, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable('users', {
	id: serial('id').primaryKey(),
	username: text('username').notNull().unique(),
	pawhash: text('password_hash').notNull()
});

   export const sessions = pgTable('sessions', {                               
        id: text('id').primaryKey(),                                               
        userId: integer('user_id')                                                 
            .notNull()                                                                 
            .references(() => users.id, { onDelete: 'cascade' }),                      
        expiresAt: timestamp('expires_at').notNull()                               
    }); 