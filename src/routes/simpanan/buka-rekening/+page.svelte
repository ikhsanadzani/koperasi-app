<script lang="ts">
	let { data, form } = $props();
</script>

<div class="max-w-md p-6">
    <h1 class="mb-4 text-xl font-semibold">Buka Rekening Simpanan</h1>

    {#if form?.success}
        <p class="mb-4 rounded bg-green-100 px-3 py-2 text-green-700">Rekening berhasil dibuka</p>
    {/if}

    <form method="POST" class="flex flex-col gap-4">
        <div>
            <label for="anggotaId" class="mb-1 block text-sm font-medium">Anggota</label>
            <select 
                name="anggotaId" 
                id="anggotaId"
                class="w-full rounded border px-3 py-2"
            
            >
                <option value="">-- Pilih Anggota --</option>
                {#each data.daftarAnggota as a}
					<option value={a.id}>{a.nama}</option>
				{/each}
            </select>
            {#if form?.errors?.anggotaId}
                <p class="mt-1 text-sm text-red-600">{form.errors.anggotaId[0]}</p>
            {/if}
        </div>

        <div>
            <label for="saldo" class="mb-1 block text-sm font-medium">Saldo Awal</label>
            <input type="number" name="saldo" id="saldo" class="w-full rounded border px-3 py-2">

            {#if form?.errors?.saldo}
                <p class="mt-1 text-sm text-red-600">{form.errors.saldo[0]}</p>
            {/if}
        </div>

        <button type="button" class="rounded bg-emerald-700 px-4 py-2 text-white hover:bg-emerald-800">
            Buka Rekening
        </button>
    </form>
</div>