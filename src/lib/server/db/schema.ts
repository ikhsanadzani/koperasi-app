import { pgTable, serial, varchar, integer, numeric } from 'drizzle-orm/pg-core';
import { id } from 'zod/locales';

export const anggota = pgTable('anggota', {
	id: serial('id').primaryKey(),
	nama: varchar('nama', { length: 128 }).notNull(),
	wilayah: varchar('wilayah', { length: 128 })
});

export const rekeningSimpanan = pgTable('rekening_simpan', {
	id: serial('id').primaryKey(),
	anggotaId: integer('anggota_id').notNull().references(() => anggota.id),
	saldo: numeric('saldo', { precision: 18, scale: 2 }).notNull().default('0')
});