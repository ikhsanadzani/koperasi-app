<script lang="ts">
	let { data } = $props();
</script>

<div class="p-6">
	<div class="mb-4 flex items-center justify-between">
		<h1 class="text-xl font-semibold">Daftar Pinjaman</h1>
		<a href="/pinjaman/ajukan" class="rounded bg-emerald-700 px-4 py-2 text-white">
			+ Ajukan Pinjaman
		</a>
	</div>

	<table class="w-full border-collapse overflow-hidden rounded border">
		<thead class="bg-slate-100">
			<tr>
				<th class="p-2 text-left">Anggota</th>
				<th class="p-2 text-left">Jumlah</th>
				<th class="p-2 text-left">Status</th>
			</tr>
		</thead>
		<tbody>
			{#each data.daftarPinjaman as p}
				<tr class="border-t">
					<td class="p-2">{p.namaAnggota}</td>
					<td class="p-2">Rp {p.jumlahPinjaman}</td>
					<td class="p-2">
						<span class="rounded bg-amber-100 px-2 py-1 text-xs text-amber-800">{p.status}</span>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>