<?php

namespace Tests\Feature;

use Tests\TestCase;

class CorsConfigTest extends TestCase
{
    public function test_cors_preflight_allows_localhost_3000_origin(): void
    {
        $response = $this->withHeaders([
            'Origin' => 'http://localhost:3000',
            'Access-Control-Request-Method' => 'POST',
            'Access-Control-Request-Headers' => 'Authorization, Content-Type',
        ])->options('/api/programs');

        $response->assertStatus(204)
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
    }

    public function test_cors_blocks_unlisted_origin(): void
    {
        $response = $this->withHeaders([
            'Origin' => 'http://unauthorized-origin.test',
        ])->getJson('/api/programs');

        $this->assertNotSame(
            'http://unauthorized-origin.test',
            $response->headers->get('Access-Control-Allow-Origin')
        );
    }
}
