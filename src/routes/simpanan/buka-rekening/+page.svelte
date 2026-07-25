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
                <option value="">-- Pilih Anggota</option>
            </select>
        </div>
    </form>
</div>