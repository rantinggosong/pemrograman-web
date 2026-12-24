@extends('layouts.app')

@section('content')
<div class="max-w-5xl mx-auto px-4 py-10">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
            <p class="text-xs font-bold uppercase tracking-widest text-gray-500">Sprint 10 · File Management</p>
            <h1 class="font-serif text-3xl font-bold text-dark">Daftar &amp; Upload Program</h1>
        </div>
        <a href="{{ route('menu.index') }}" class="px-4 py-2 rounded-xl bg-dark text-white text-sm font-semibold hover:opacity-90 transition">
            &larr; Kembali ke Menu
        </a>
    </div>

    @if (session('success'))
        <div class="mb-6 p-4 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-sm font-medium">
            {{ session('success') }}
        </div>
    @endif

    @if  ($errors->any())
        <div class="mb-6 p-4 rounded-2xl bg-red-100 border border-red-300 text-red-900 text-sm">
            <p class="font-bold mb-1">Validasi gagal:</p>
            <ul class="list-disc list-inside space-y-1">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    {{-- Task 02 & 03: Form Upload Multipart + Validasi --}}
    <div class="bg-white/90 backdrop-blur rounded-3xl shadow-md p-6 mb-10 border border-[#C6A689]">
        <h2 class="font-serif text-xl font-bold text-dark mb-4">Tambah Program Baru</h2>
        <form action="{{ route('programs.store') }}" method="POST" enctype="multipart/form-data" class="space-y-4">
            @csrf
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label for="name" class="block text-sm font-semibold text-gray-800 mb-1">Nama Program</label>
                    <input type="text" id="name" name="name" value="{{ old('name') }}" required
                        class="w-full px-4 py-2.5 rounded-xl border border-[#C6A689] bg-white focus:outline-none focus:ring-2 focus:ring-dark"
                        placeholder="Contoh: Program Pendidikan">
                    @error('name')
                        <p class="text-xs text-red-600 mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label for="image" class="block text-sm font-semibold text-gray-800 mb-1">Gambar Program (Maks. 2048 KB)</label>
                    <input type="file" id="image" name="image" accept="image/*"
                        class="w-full px-3 py-2 rounded-xl border border-[#C6A689] bg-white text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-dark file:text-white file:text-xs file:font-semibold">
                    @error('image')
                        <p class="text-xs text-red-600 mt-1">{{ $message }}</p>
                    @enderror
                </div>
            </div>

            <div>
                <label for="description" class="block text-sm font-semibold text-gray-800 mb-1">Deskripsi</label>
                <textarea id="description" name="description" rows="2"
                    class="w-full px-4 py-2.5 rounded-xl border border-[#C6A689] bg-white focus:outline-none focus:ring-2 focus:ring-dark"
                    placeholder="Deskripsi singkat program...">{{ old('description') }}</textarea>
                @error('description')
                    <p class="text-xs text-red-600 mt-1">{{ $message }}</p>
                @enderror
            </div>

            <button type="submit" class="px-6 py-2.5 rounded-xl bg-dark text-white text-sm font-bold hover:opacity-90 transition">
                Simpan Program
            </button>
        </form>
    </div>

    {{-- Task 04: Display Uploaded Image & CRUD --}}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @forelse ($programs as $program)
            <div class="bg-white/95 rounded-3xl shadow-md overflow-hidden border border-[#C6A689] flex flex-col">
                @if ($program->image)
                    <img src="{{ asset('storage/' . $program->image) }}" alt="{{ $program->name }}" class="w-full h-48 object-cover">
                @else
                    <div class="w-full h-48 bg-[#E9D7C6] flex items-center justify-center text-xs font-semibold text-gray-500">
                        Belum ada gambar
                    </div>
                @endif

                <div class="p-5 flex-1 flex flex-col gap-3">
                    <div>
                        <h3 class="font-serif text-lg font-bold text-dark">{{ $program->name }}</h3>
                        <p class="text-sm text-gray-500 mt-1">{{ $program->description ?: 'Tidak ada deskripsi.' }}</p>
                        @if ($program->image)
                            <p class="text-[11px] text-gray-500 mt-2 break-all">Path: <code>{{ $program->image }}</code></p>
                        @endif
                    </div>

                    <details class="mt-auto pt-2 border-t border-[#E9D7C6]">
                        <summary class="cursor-pointer text-xs font-bold text-dark">Edit Program</summary>
                        <form action="{{ route('programs.update', $program) }}" method="POST" enctype="multipart/form-data" class="mt-3 space-y-2">
                            @csrf
                            @method('PUT')
                            <input type="text" name="name" value="{{ $program->name }}" required
                                class="w-full px-3 py-1.5 rounded-lg border border-[#C6A689] text-xs">
                            <textarea name="description" rows="2"
                                class="w-full px-3 py-1.5 rounded-lg border border-[#C6A689] text-xs">{{ $program->description }}</textarea>
                            <input type="file" name="image" accept="image/*" class="w-full text-xs">
                            <button type="submit" class="w-full py-1.5 rounded-lg bg-dark text-white text-xs font-semibold">
                                Perbarui
                            </button>
                        </form>
                    </details>

                    <form action="{{ route('programs.destroy', $program) }}" method="POST" onsubmit="return confirm('Hapus program ini?')">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="w-full py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition">
                            Hapus
                        </button>
                    </form>
                </div>
            </div>
        @empty
            <div class="col-span-full text-center py-10 bg-white/80 rounded-3xl border border-[#C6A689] text-gray-500">
                Belum ada data program. Silakan tambahkan program baru di atas.
            </div>
        @endforelse
    </div>
</div>
@endsection
