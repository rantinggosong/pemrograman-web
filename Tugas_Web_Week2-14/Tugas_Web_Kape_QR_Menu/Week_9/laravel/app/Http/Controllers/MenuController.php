<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Menu;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class MenuController extends Controller
{
    public function index(Request $request): View
    {
        $categories = Category::all();

        $query = Menu::with('category');

        if ($request->filled('kategori') && $request->kategori !== 'all') {
            $query->whereHas('category', function ($builder) use ($request) {
                $builder->where('slug', $request->kategori);
            });
        }

        if ($request->filled('search')) {
            $keyword = $request->search;
            $query->where(function ($builder) use ($keyword) {
                $builder->where('nama', 'like', "%{$keyword}%")
                    ->orWhere('deskripsi', 'like', "%{$keyword}%");
            });
        }

        $menus = $query->orderBy('id', 'asc')->get();

        return view('menu.index', [
            'categories' => $categories,
            'menus' => $menus,
            'activeCategory' => $request->get('kategori', 'all'),
            'searchKeyword' => $request->get('search', ''),
        ]);
    }

    public function create(): View
    {
        return view('menu.create', [
            'categories' => Category::all(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Menu::create([
            'category_id' => $request->input('category_id'),
            'nama' => $request->input('nama'),
            'harga' => (int) $request->input('harga'),
            'gambar' => $request->input('gambar') ?: 'asset/images.jpeg',
            'status' => $request->input('status') ?: 'Tersedia',
            'deskripsi' => $request->input('deskripsi'),
        ]);

        return redirect()->route('menu.index')->with('success', 'Menu berhasil ditambahkan.');
    }

    public function edit(int $id): View
    {
        return view('menu.edit', [
            'menu' => Menu::findOrFail($id),
            'categories' => Category::all(),
        ]);
    }

    public function update(Request $request, int $id): RedirectResponse
    {
        $menu = Menu::findOrFail($id);
        $menu->update([
            'category_id' => $request->input('category_id'),
            'nama' => $request->input('nama'),
            'harga' => (int) $request->input('harga'),
            'gambar' => $request->input('gambar') ?: $menu->gambar,
            'status' => $request->input('status') ?: $menu->status,
            'deskripsi' => $request->input('deskripsi'),
        ]);

        return redirect()->route('menu.index')->with('success', 'Menu berhasil diperbarui.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $menu = Menu::findOrFail($id);
        $menu->delete();

        return redirect()->route('menu.index')->with('success', 'Menu berhasil dihapus.');
    }
}
