<?php

namespace Database\Seeders;

use App\Models\Program;
use Illuminate\Database\Seeder;

class ProgramSeeder extends Seeder
{
    public function run(): void
    {
        $programs = [
            ['name' => 'Program A', 'description' => 'Program dasar pengembangan web'],
            ['name' => 'Program B', 'description' => 'Program lanjutan REST API & JWT'],
            ['name' => 'Program C', 'description' => 'Program arsitektur backend Laravel'],
        ];

        foreach ($programs as $program) {
            Program::updateOrCreate(['name' => $program['name']], $program);
        }
    }
}
