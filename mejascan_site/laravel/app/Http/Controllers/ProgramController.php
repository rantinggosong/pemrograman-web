<?php

namespace App\Http\Controllers;

use App\Models\Program;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class ProgramController extends Controller
{
    /**
     * Display the programs catalog and upload form.
     */
    public function index(): View
    {
        $programs = Program::orderBy('id', 'desc')->get();

        return view('programs.index', [
            'title' => 'Manajemen Program · File Upload',
            'programs' => $programs,
        ]);
    }

    /**
     * Store a newly created program with validated image upload.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['required', 'image', 'max:2048'],
        ]);

        $path = $request->file('image')->store('programs', 'public');

        Program::create([
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'image' => $path,
        ]);

        return redirect()
            ->route('programs.index')
            ->with('success', 'Program dan gambar berhasil ditambahkan.');
    }

    /**
     * Update an existing program and optionally replace its image.
     */
    public function update(Request $request, Program $program): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        $data = [
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
        ];

        if ($request->hasFile('image')) {
            if ($program->image) {
                Storage::disk('public')->delete($program->image);
            }
            $data['image'] = $request->file('image')->store('programs', 'public');
        }

        $program->update($data);

        return redirect()
            ->route('programs.index')
            ->with('success', 'Program berhasil diperbarui.');
    }

    /**
     * Remove a program and its stored image file if present.
     */
    public function destroy(Program $program): RedirectResponse
    {
        if ($program->image) {
            Storage::disk('public')->delete($program->image);
        }

        $program->delete();

        return redirect()
            ->route('programs.index')
            ->with('success', 'Program berhasil dihapus.');
    }
}
