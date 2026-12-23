@extends('layouts.app')

@section('content')
<div class="max-w-xl mx-auto px-6 py-12">
    <h1 class="font-serif text-3xl font-extrabold text-[#1A110A] mb-6">Edit Menu</h1>
    <form action="{{ route('menu.update', $menu->id) }}" method="POST" class="space-y-4 bg-white/60 p-6 rounded-2xl border border-[#1A110A]/10 shadow">
        @csrf
        @method('PUT')
        <div>
            <label class="block text-sm font-semibold text-[#1A110A] mb-1">Kategori</label>
            <select name="category_id" required class="w-full px-4 py-2.5 rounded-xl border border-[#1A110A]/20 bg-white">
                @foreach($categories as $category)
                    <option value="{{ $category->id }}" {{ $menu->category_id === $category->id ? 'selected' : '' }}>{{ $category->nama_kategori }}</option>
                @endforeach
            </select>
        </div>
        <div>
            <label class="block text-sm font-semibold text-[#1A110A] mb-1">Nama Menu</label>
            <input type="text" name="nama" value="{{ $menu->nama }}" required class="w-full px-4 py-2.5 rounded-xl border border-[#1A110A]/20 bg-white">
        </div>
        <div>
            <label class="block text-sm font-semibold text-[#1A110A] mb-1">Harga</label>
            <input type="number" name="harga" value="{{ $menu->harga }}" min="0" required class="w-full px-4 py-2.5 rounded-xl border border-[#1A110A]/20 bg-white">
        </div>
        <div>
            <label class="block text-sm font-semibold text-[#1A110A] mb-1">Status</label>
            <select name="status" class="w-full px-4 py-2.5 rounded-xl border border-[#1A110A]/20 bg-white">
                @foreach(['Tersedia', 'Best Seller', 'Promo', 'Habis'] as $st)
                    <option value="{{ $st }}" {{ $menu->status === $st ? 'selected' : '' }}>{{ $st }}</option>
                @endforeach
            </select>
        </div>
        <div>
            <label class="block text-sm font-semibold text-[#1A110A] mb-1">Deskripsi</label>
            <textarea name="deskripsi" rows="3" class="w-full px-4 py-2.5 rounded-xl border border-[#1A110A]/20 bg-white">{{ $menu->deskripsi }}</textarea>
        </div>
        <div class="flex gap-3 pt-2">
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-[#1A110A] text-[#D5B99F] font-semibold">Update</button>
            <a href="{{ route('menu.index') }}" class="px-6 py-2.5 rounded-xl border border-[#1A110A]/30 text-[#1A110A] font-semibold">Batal</a>
        </div>
    </form>
</div>
@endsection
