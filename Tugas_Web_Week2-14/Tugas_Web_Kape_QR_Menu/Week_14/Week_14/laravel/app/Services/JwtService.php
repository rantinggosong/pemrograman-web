<?php

namespace App\Services;

use App\Models\User;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class JwtService
{
    private string $secret;
    private int $ttl;

    public function __construct()
    {
        $secret = (string) env('JWT_SECRET', '');
        if ($secret === '') {
            $appKey = (string) config('app.key', 'kape-qr-menu-default-jwt-secret-key');
            $secret = str_starts_with($appKey, 'base64:')
                ? (base64_decode(substr($appKey, 7)) ?: $appKey)
                : $appKey;
        }

        $this->secret = $secret;
        $this->ttl = (int) env('JWT_TTL', 3600);
    }

    /**
     * Membuat token JWT (HS256) untuk user yang berhasil login.
     */
    public function generateToken(User $user): string
    {
        $issuedAt = time();

        $payload = [
            'iss' => config('app.url'),
            'sub' => $user->id,
            'userId' => $user->id,
            'email' => $user->email,
            'iat' => $issuedAt,
            'exp' => $issuedAt + $this->ttl,
        ];

        return JWT::encode($payload, $this->secret, 'HS256');
    }

    /**
     * Memverifikasi signature dan masa berlaku JWT token.
     */
    public function verifyToken(string $token): object
    {
        return JWT::decode($token, new Key($this->secret, 'HS256'));
    }
}
