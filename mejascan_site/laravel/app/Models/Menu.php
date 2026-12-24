<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\Menu
 *
 * @property int $id
 * @property int $category_id
 * @property string $nama
 * @property int $harga
 * @property string|null $gambar
 * @property string $status
 * @property string|null $deskripsi
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Category $category
 * @property-read string $harga_formatted
 * @method static \Illuminate\Database\Eloquent\Builder|Menu newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Menu newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Menu query()
 * @mixin \Illuminate\Database\Eloquent\Model
 */
class Menu extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'nama',
        'harga',
        'gambar',
        'status',
        'deskripsi',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function getHargaFormattedAttribute(): string
    {
        $harga = $this->harga ?? ($this->attributes['harga'] ?? 0);
        return 'Rp ' . number_format((int) $harga, 0, ',', '.');
    }
}

