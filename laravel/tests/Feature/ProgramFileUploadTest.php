<?php

namespace Tests\Feature;

use App\Models\Program;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ProgramFileUploadTest extends TestCase
{
    use RefreshDatabase;

    public function test_program_can_be_created_with_valid_image_and_displayed(): void
    {
        Storage::fake('public');

        $file = UploadedFile::fake()->image('program-a.jpg', 600, 400)->size(500);

        $response = $this->post('/programs', [
            'name' => 'Program Pendidikan',
            'description' => 'Program dengan gambar valid',
            'image' => $file,
        ]);

        $response->assertRedirect('/programs');

        $program = Program::first();
        $this->assertNotNull($program);
        $this->assertNotNull($program->image);
        Storage::disk('public')->assertExists($program->image);

        $page = $this->get('/programs');
        $page->assertStatus(200);
        $page->assertSee('Program Pendidikan');
        $page->assertSee('storage/' . $program->image);
    }

    public function test_upload_fails_when_image_is_missing(): void
    {
        $response = $this->from('/programs')->post('/programs', [
            'name' => 'Program Tanpa Gambar',
            'description' => 'Harus ditolak',
        ]);

        $response->assertRedirect('/programs');
        $response->assertSessionHasErrors('image');
        $this->assertDatabaseCount('programs', 0);
    }

    public function test_upload_fails_when_file_is_not_an_image(): void
    {
        Storage::fake('public');

        $pdf = UploadedFile::fake()->create('dokumen.pdf', 100, 'application/pdf');

        $response = $this->from('/programs')->post('/programs', [
            'name' => 'Program PDF',
            'image' => $pdf,
        ]);

        $response->assertRedirect('/programs');
        $response->assertSessionHasErrors('image');
        $this->assertDatabaseCount('programs', 0);
    }

    public function test_upload_fails_when_image_exceeds_2048_kb(): void
    {
        Storage::fake('public');

        $largeImage = UploadedFile::fake()->image('besar.jpg')->size(3000);

        $response = $this->from('/programs')->post('/programs', [
            'name' => 'Program Terlalu Besar',
            'image' => $largeImage,
        ]);

        $response->assertRedirect('/programs');
        $response->assertSessionHasErrors('image');
        $this->assertDatabaseCount('programs', 0);
    }

    public function test_program_can_be_updated_and_deleted_with_storage_cleanup(): void
    {
        Storage::fake('public');

        $oldImage = UploadedFile::fake()->image('old.jpg')->size(200);
        $this->post('/programs', [
            'name' => 'Program Awal',
            'description' => 'Deskripsi awal',
            'image' => $oldImage,
        ]);

        $program = Program::first();
        $oldPath = $program->image;

        // Update without replacing image
        $this->put("/programs/{$program->id}", [
            'name' => 'Program Diubah',
            'description' => 'Deskripsi diubah',
        ])->assertRedirect('/programs');

        $program->refresh();
        $this->assertSame('Program Diubah', $program->name);
        $this->assertSame($oldPath, $program->image);
        Storage::disk('public')->assertExists($oldPath);

        // Update with new image
        $newImage = UploadedFile::fake()->image('new.jpg')->size(200);
        $this->put("/programs/{$program->id}", [
            'name' => 'Program Gambar Baru',
            'image' => $newImage,
        ])->assertRedirect('/programs');

        $program->refresh();
        Storage::disk('public')->assertMissing($oldPath);
        Storage::disk('public')->assertExists($program->image);

        // Delete program
        $this->delete("/programs/{$program->id}")->assertRedirect('/programs');
        $this->assertDatabaseCount('programs', 0);
        Storage::disk('public')->assertMissing($program->image);
    }
}
