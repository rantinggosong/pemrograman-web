<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

// Week 14: pesan lewat QR meja. Data di cache file (tanpa database).
class MejaController extends Controller
{
    private function get(string $key, array $default = []): array
    {
        return Cache::store('file')->get("meja.$key", $default);
    }

    private function change(string $key, callable $fn, array $default = []): array
    {
        return Cache::store('file')->lock("lock.$key", 5)->block(3, function () use ($key, $fn, $default) {
            $data = $fn($this->get($key, $default));
            Cache::store('file')->forever("meja.$key", $data);
            return $data;
        });
    }

    private function seed(): array
    {
        return json_decode(file_get_contents(database_path('data/meja_menu.json')), true);
    }

    private function admin(Request $r): void
    {
        abort_unless(in_array($r->ip(), ['127.0.0.1', '::1']), 403);
    }

    public function menu()
    {
        return $this->get('menu', $this->seed());
    }

    public function order(Request $r)
    {
        $d = $r->json()->all();
        $item = collect($this->menu())->firstWhere('id', (int) ($d['menuId'] ?? 0));
        abort_unless($item, 404);
        $qty = max(1, min(20, (int) ($d['qty'] ?? 1)));
        $this->change('orders', function (array $orders) use ($d, $item, $qty) {
            array_unshift($orders, [
                'id' => count($orders) + 1,
                'meja' => max(1, (int) ($d['meja'] ?? 1)),
                'nama' => $item['nama'],
                'qty' => $qty,
                'total' => $item['harga'] * $qty,
                'catatan' => mb_substr((string) ($d['catatan'] ?? ''), 0, 150),
                'selesai' => false,
                'jam' => now('Asia/Jakarta')->format('H:i'),
            ]);
            return $orders;
        });
        return response()->json(['ok' => true], 201);
    }

    public function orders(Request $r)
    {
        $this->admin($r);
        return $this->get('orders');
    }

    public function done(Request $r, int $id)
    {
        $this->admin($r);
        return $this->change('orders', fn ($o) => array_map(
            fn ($x) => $x['id'] === $id ? [...$x, 'selesai' => true] : $x, $o
        ));
    }

    public function save(Request $r, ?int $id = null)
    {
        $this->admin($r);
        $d = $r->json()->all();
        $item = [
            'nama' => mb_substr((string) ($d['nama'] ?? ''), 0, 60),
            'harga' => max(0, (int) ($d['harga'] ?? 0)),
            'kategori' => in_array($d['kategori'] ?? '', ['Makanan', 'Minuman', 'Snack']) ? $d['kategori'] : 'Makanan',
            'deskripsi' => mb_substr((string) ($d['deskripsi'] ?? ''), 0, 200),
            'gambar' => (string) ($d['gambar'] ?? 'asset/nasi.jpeg'),
        ];
        return $this->change('menu', function (array $menu) use ($id, $item) {
            if ($id === null) {
                $menu[] = ['id' => max([0, ...array_column($menu, 'id')]) + 1, 'rating' => 4.5, ...$item];
                return $menu;
            }
            return array_map(fn ($x) => $x['id'] === $id ? [...$x, ...$item] : $x, $menu);
        }, $this->seed());
    }

    public function delete(Request $r, int $id)
    {
        $this->admin($r);
        return $this->change('menu', fn ($m) => array_values(array_filter($m, fn ($x) => $x['id'] !== $id)), $this->seed());
    }

    public function info(Request $r)
    {
        $this->admin($r);
        return ['url' => 'http://'.gethostbyname(gethostname()).':'.$r->getPort()];
    }
}
