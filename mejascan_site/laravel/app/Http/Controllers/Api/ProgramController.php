<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Program;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProgramController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Program::all(),
        ], 200);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('programs', 'public');
        }

        $program = Program::create($validated);

        return response()->json([
            'data' => $program,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $program = Program::find($id);

        if (! $program) {
            return response()->json([
                'message' => 'Program not found',
            ], 404);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        if ($request->hasFile('image')) {
            if ($program->image) {
                Storage::disk('public')->delete($program->image);
            }
            $validated['image'] = $request->file('image')->store('programs', 'public');
        }

        $program->update($validated);

        return response()->json([
            'data' => $program,
        ], 200);
    }

    public function destroy(int $id): JsonResponse
    {
        $program = Program::find($id);

        if (! $program) {
            return response()->json([
                'message' => 'Program not found',
            ], 404);
        }

        if ($program->image) {
            Storage::disk('public')->delete($program->image);
        }

        $program->delete();

        return response()->json([
            'message' => 'Program deleted successfully',
        ], 200);
    }
}
