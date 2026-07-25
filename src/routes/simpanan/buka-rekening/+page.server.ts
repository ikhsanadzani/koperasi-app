import { db } from '$lib/server/db';
import { rekeningSimpanan, anggota } from '$lib/server/db/schema';
import { z } from 'zod';
import { fail } from '@sveltejs/kit';

const schema = z.object({
	anggotaId: z.coerce.number().min(1, 'Anggota wajib dipilih'),
	saldo: z.coerce.number().min(0, 'Saldo tidak boleh negatif')
});

export const load = async () => {
	const daftarAnggota = await db.select().from(anggota);
	return { daftarAnggota };
};

export const actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const result = schema.safeParse({
			anggotaId: formData.get('anggotaId'),
			saldo: formData.get('saldo')
		});

		if (!result.success) {
			return fail(400, { errors: result.error.flatten().fieldErrors });
		}

		await db.insert(rekeningSimpanan).values({
			anggotaId: result.data.anggotaId,
			saldo: result.data.saldo.toString()
		});

		return { success: true };
	}
};