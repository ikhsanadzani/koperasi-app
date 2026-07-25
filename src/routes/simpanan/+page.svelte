<script lang="ts">
    let { data } = $props();
</script>

<div class="p-6">
    <div class="mb-4 flex item-center justify-between">
        <h1 class="text-x1 font-semibold">Daftar Rekening Simpanan</h1>
        <a href="/simpanan/buka-rekening" class="rounded bg-emerald-700 px-4 py-2 text-white">
			+ Buka Rekening
		</a>
    </div>

    <table class="w-full border-collapse overflow-hidden rounded border">
        <thead class="bg-slate-100">
            <tr>
                <th class="p-2 text-left">Anggota</th>
                <th class="p-2 text-left">Saldo</th>
            </tr>
        </thead>
        <tbody>
            {#each data.daftarRekening as rek }
                <tr class="border-t">
                    <td class="p-2">{rek.namaAnggota}</td>
                    <td class="p-2">Rp {rek.saldo}</td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>