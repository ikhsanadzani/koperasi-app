import { db } from '$lib/server/db';
import { pinjaman, anggota } from '$lib/server/db/schema';
import { z } from 'zod';
import { fail } from '@sveltejs/kit';

const schema = z.object({
	anggotaId: z.coerce.number().min(1, 'Anggota wajib dipilih'),
	jumlahPinjaman: z.coerce.number().min(1, 'Jumlah pinjaman harus lebih dari 0')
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
			jumlahPinjaman: formData.get('jumlahPinjaman')
		});

		if (!result.success) {
			return fail(400, { errors: result.error.flatten().fieldErrors });
		}

		await db.insert(pinjaman).values({
			anggotaId: result.data.anggotaId,
			jumlahPinjaman: result.data.jumlahPinjaman.toString()
		});

		return { success: true };
	}
};