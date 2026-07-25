import { db } from "$lib/server/db";
import { rekeningSimpanan, anggota } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { id } from "zod/locales";

export const load = async () => {
    const daftarRekening = await db
        .select({
            id: rekeningSimpanan.id,
            saldo: rekeningSimpanan.saldo,
            namaAnggota: anggota.nama
        })
        .from(rekeningSimpanan)
        .innerJoin(anggota, eq(rekeningSimpanan.anggotaId, anggota.id));

        return { daftarRekening };
};