<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Menu;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MenuApiController extends Controller
{
    /**
     * Menampilkan seluruh daftar menu (mendukung filter kategori & pencarian).
     */
    public function index(Request $request): JsonResponse
    {
        $query = Menu::with('category');

        if ($request->filled('kategori') && strtolower((string) $request->kategori) !== 'all') {
            $kategori = (string) $request->kategori;
            $query->whereHas('category', function ($builder) use ($kategori) {
                $builder->where('slug', $kategori)
                    ->orWhere('nama_kategori', $kategori);
            });
        }

        if ($request->filled('search')) {
            $keyword = (string) $request->search;
            $query->where(function ($builder) use ($keyword) {
                $builder->where('nama', 'like', "%{$keyword}%")
                    ->orWhere('deskripsi', 'like', "%{$keyword}%");
            });
        }

        $menus = $query->orderBy('id', 'asc')->get();

        return response()->json([
            'data' => $menus,
        ], 200);
    }

    /**
     * Menyimpan data menu baru dengan validasi input.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'nama' => ['required', 'string', 'max:100'],
            'harga' => ['required', 'integer', 'min:0'],
            'gambar' => ['nullable', 'string', 'max:255'],
            'status' => ['nullable', 'string', 'max:50'],
            'deskripsi' => ['nullable', 'string'],
        ]);

        $menu = Menu::create([
            'category_id' => $validated['category_id'],
            'nama' => $validated['nama'],
            'harga' => $validated['harga'],
            'gambar' => $validated['gambar'] ?? 'asset/images.jpeg',
            'status' => $validated['status'] ?? 'Tersedia',
            'deskripsi' => $validated['deskripsi'] ?? null,
        ]);

        $menu->load('category');

        return response()->json([
            'message' => 'Menu berhasil ditambahkan.',
            'data' => $menu,
        ], 201);
    }

    /**
     * Menampilkan detail satu menu berdasarkan ID.
     */
    public function show(int|string $id): JsonResponse
    {
        $menu = Menu::with('category')->find($id);

        if (! $menu) {
            return response()->json([
                'message' => 'Menu tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'data' => $menu,
        ], 200);
    }

    /**
     * Memperbarui data menu berdasarkan ID dengan validasi input.
     */
    public function update(Request $request, int|string $id): JsonResponse
    {
        $menu = Menu::find($id);

        if (! $menu) {
            return response()->json([
                'message' => 'Menu tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'category_id' => ['sometimes', 'required', 'integer', 'exists:categories,id'],
            'nama' => ['sometimes', 'required', 'string', 'max:100'],
            'harga' => ['sometimes', 'required', 'integer', 'min:0'],
            'gambar' => ['nullable', 'string', 'max:255'],
            'status' => ['nullable', 'string', 'max:50'],
            'deskripsi' => ['nullable', 'string'],
        ]);

        $menu->update($validated);
        $menu->load('category');

        return response()->json([
            'message' => 'Menu berhasil diperbarui.',
            'data' => $menu,
        ], 200);
    }

    /**
     * Menghapus data menu berdasarkan ID.
     */
    public function destroy(int|string $id): JsonResponse
    {
        $menu = Menu::find($id);

        if (! $menu) {
            return response()->json([
                'message' => 'Menu tidak ditemukan.',
            ], 404);
        }

        $menu->delete();

        return response()->json([
            'message' => 'Menu berhasil dihapus.',
        ], 200);
    }

    /**
     * Menampilkan daftar kategori sebagai referensi ID kategori.
     */
    public function categories(): JsonResponse
    {
        return response()->json([
            'data' => Category::orderBy('id', 'asc')->get(),
        ], 200);
    }
}
