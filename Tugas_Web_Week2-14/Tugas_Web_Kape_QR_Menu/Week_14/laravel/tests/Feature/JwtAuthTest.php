<?php

namespace Tests\Feature;

use App\Models\Program;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class JwtAuthTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        User::create([
            'name' => 'Demo User',
            'email' => 'user@example.com',
            'password' => Hash::make('password'),
        ]);

        Program::create([
            'name' => 'Program A',
            'description' => 'Sample program',
        ]);
    }

    public function test_login_succeeds_with_valid_credentials(): void
    {
        $response = $this->postJson('/api/login', [
            'email' => 'user@example.com',
            'password' => 'password',
        ]);

        $response->assertStatus(200)
            ->assertJsonStructure(['access_token', 'token_type'])
            ->assertJson(['token_type' => 'bearer']);
    }

    public function test_login_fails_with_wrong_password(): void
    {
        $response = $this->postJson('/api/login', [
            'email' => 'user@example.com',
            'password' => 'wrong-password',
        ]);

        $response->assertStatus(401);
    }

    public function test_login_fails_when_user_not_found(): void
    {
        $response = $this->postJson('/api/login', [
            'email' => 'notfound@example.com',
            'password' => 'password',
        ]);

        $response->assertStatus(401);
    }

    public function test_programs_endpoint_rejects_request_without_token(): void
    {
        $response = $this->getJson('/api/programs');

        $response->assertStatus(401)
            ->assertJson(['message' => 'Unauthorized']);
    }

    public function test_programs_endpoint_rejects_invalid_token(): void
    {
        $response = $this->withHeaders([
            'Authorization' => 'Bearer invalidtoken',
        ])->getJson('/api/programs');

        $response->assertStatus(401)
            ->assertJson(['message' => 'Token invalid']);
    }

    public function test_programs_crud_succeeds_with_valid_jwt_token(): void
    {
        $login = $this->postJson('/api/login', [
            'email' => 'user@example.com',
            'password' => 'password',
        ]);

        $token = $login->json('access_token');
        $headers = ['Authorization' => 'Bearer '.$token];

        // GET /api/programs
        $this->withHeaders($headers)
            ->getJson('/api/programs')
            ->assertStatus(200)
            ->assertJsonPath('data.0.name', 'Program A');

        // POST /api/programs
        $created = $this->withHeaders($headers)
            ->postJson('/api/programs', [
                'name' => 'Program B',
                'description' => 'Created via JWT API',
            ])
            ->assertStatus(201)
            ->assertJsonPath('data.name', 'Program B');

        $id = $created->json('data.id');

        // PUT /api/programs/{id}
        $this->withHeaders($headers)
            ->putJson("/api/programs/{$id}", [
                'name' => 'Program B Updated',
                'description' => 'Updated via JWT API',
            ])
            ->assertStatus(200)
            ->assertJsonPath('data.name', 'Program B Updated');

        // DELETE /api/programs/{id}
        $this->withHeaders($headers)
            ->deleteJson("/api/programs/{$id}")
            ->assertStatus(200)
            ->assertJson(['message' => 'Program deleted successfully']);
    }
}
