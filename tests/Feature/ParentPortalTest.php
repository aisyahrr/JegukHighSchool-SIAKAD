<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ParentPortalTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_parent_dashboard_renders_with_real_student_data(): void
    {
        $parentUser = User::where('email', 'orangtua@siakad.test')->firstOrFail();

        $this->actingAs($parentUser)
            ->get(route('orangtua.dashboard'))
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('orangtua/DashboardOrangTuaPage')
                ->has('studentInfo')
                ->where('studentInfo.name', 'Siswa Demo')
                ->has('urgentAlerts')
                ->has('payments')
            );
    }

    public function test_parent_grades_renders_real_db_grades(): void
    {
        $parentUser = User::where('email', 'orangtua@siakad.test')->firstOrFail();

        $this->actingAs($parentUser)
            ->get(route('orangtua.nilai'))
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('orangtua/NilaiAnakPage')
                ->has('child')
                ->has('dbGrades')
                ->has('className')
            );
    }

    public function test_parent_payments_renders_with_summary(): void
    {
        $parentUser = User::where('email', 'orangtua@siakad.test')->firstOrFail();

        $this->actingAs($parentUser)
            ->get(route('orangtua.keuangan'))
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('orangtua/KeuanganAnakPage')
                ->has('payments')
                ->has('summary')
            );
    }

    public function test_parent_announcements_renders_real_announcements(): void
    {
        $parentUser = User::where('email', 'orangtua@siakad.test')->firstOrFail();

        $this->actingAs($parentUser)
            ->get(route('orangtua.pengumuman'))
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('orangtua/PengumumanOrangTuaPage')
                ->has('dbAnnouncements')
            );
    }

    public function test_parent_attendance_renders_student_info(): void
    {
        $parentUser = User::where('email', 'orangtua@siakad.test')->firstOrFail();

        $this->actingAs($parentUser)
            ->get(route('orangtua.presensi'))
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('orangtua/PresensiAnakPage')
                ->has('studentInfo')
                ->where('studentInfo.name', 'Siswa Demo')
                ->has('attendanceStats')
            );
    }
}
