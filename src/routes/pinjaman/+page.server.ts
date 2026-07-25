import { db } from '$lib/server/db';
import { pinjaman, anggota } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

export const load = async () => {
	const daftarPinjaman = await db
		.select({
			id: pinjaman.id,
			namaAnggota: anggota.nama,
			jumlahPinjaman: pinjaman.jumlahPinjaman,
			status: pinjaman.status
		})
		.from(pinjaman)
		.innerJoin(anggota, eq(pinjaman.anggotaId, anggota.id));

	return { daftarPinjaman };
};