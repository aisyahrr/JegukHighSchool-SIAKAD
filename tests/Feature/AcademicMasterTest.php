<?php

use App\Models\AcademicYear;
use App\Models\ClassStudent;
use App\Models\SchoolClass;
use App\Models\Student;
use App\Models\StudentParent;
use App\Models\Subject;
use App\Models\Teacher;
use App\Models\User;
use Database\Seeders\AcademicMasterSeeder;
use Database\Seeders\UserSeeder;

beforeEach(function () {
    $this->seed(UserSeeder::class);
    $this->seed(AcademicMasterSeeder::class);
});

test('master academic data seeded properly with relations', function () {
    // 1. Check Admin User
    $admin = User::where('role', 'admin')->first();
    expect($admin)->not->toBeNull();

    // 2. Check Guru & Teacher Model Relation
    $guruUser = User::where('email', 'guru@siakad.test')->first();
    expect($guruUser)->not->toBeNull();
    expect($guruUser->teacher)->toBeInstanceOf(Teacher::class);
    expect($guruUser->teacher->nidn)->toBe('0415078501');

    // 3. Check Wali Kelas & Class Relation
    $waliUser = User::where('email', 'walikelas@siakad.test')->first();
    expect($waliUser)->not->toBeNull();
    expect($waliUser->teacher)->toBeInstanceOf(Teacher::class);
    expect($waliUser->teacher->classes->count())->toBeGreaterThan(0);

    // 4. Check School Class
    $class12 = SchoolClass::where('name', 'XII MIPA 1')->first();
    expect($class12)->not->toBeNull();
    expect($class12->waliKelas->id)->toBe($waliUser->teacher->id);

    // 5. Check Siswa & Parent Relation
    $siswaUser = User::where('email', 'siswa@siakad.test')->first();
    $ortuUser = User::where('email', 'orangtua@siakad.test')->first();
    expect($siswaUser->student)->toBeInstanceOf(Student::class);
    expect($siswaUser->student->parent_user_id)->toBe($ortuUser->id);

    // 6. Check ClassStudent Enrolment
    $enrolment = ClassStudent::where('student_id', $siswaUser->student->id)->first();
    expect($enrolment)->not->toBeNull();
    expect($enrolment->schoolClass->name)->toBe('XII MIPA 1');
    expect($enrolment->academicYear->is_active)->toBeTrue();

    // 7. Check Subjects
    expect(Subject::where('code', 'MAT-P')->exists())->toBeTrue();
});

test('admin can access master data and create new class', function () {
    $admin = User::where('role', 'admin')->first();

    $response = $this->actingAs($admin)->get(route('admin.master-data'));
    $response->assertOk();

    $storeResponse = $this->actingAs($admin)->post(route('admin.master-data.kelas.store'), [
        'name' => 'X-B Unggulan',
        'grade_level' => 'X',
    ]);

    $storeResponse->assertRedirect();
    expect(SchoolClass::where('name', 'X-B Unggulan')->exists())->toBeTrue();
});

test('admin can create new subject', function () {
    $admin = User::where('role', 'admin')->first();

    $response = $this->actingAs($admin)->post(route('admin.master-data.mapel.store'), [
        'code' => 'SEJ-IND',
        'name' => 'Sejarah Indonesia',
    ]);

    $response->assertRedirect();
    expect(Subject::where('code', 'SEJ-IND')->exists())->toBeTrue();
});

test('admin can assign multiple existing student users to a class', function () {
    $admin = User::where('role', 'admin')->first();
    $class = SchoolClass::where('name', 'XII MIPA 1')->first();
    $activeYear = AcademicYear::where('is_active', true)->first();

    $users = collect([1, 2])->map(fn ($index) => User::create([
        'name' => "Siswa Baru {$index}",
        'email' => "siswabaru{$index}@siakad.test",
        'password' => 'password',
        'role' => 'siswa',
        'is_active' => true,
    ]));

    $response = $this->actingAs($admin)->post(route('admin.data-akademik.siswa.store'), [
        'user_ids' => $users->pluck('id')->all(),
        'rombel' => $class->id,
        'angkatan' => '2026',
    ]);

    $response->assertRedirect();

    foreach ($users as $user) {
        $student = Student::where('user_id', $user->id)->first();
        expect($student)->not->toBeNull();
        expect($student->nisn)->toHaveLength(10);
        expect(ClassStudent::where('student_id', $student->id)
            ->where('academic_year_id', $activeYear->id)
            ->where('school_class_id', $class->id)
            ->exists())->toBeTrue();
    }
});

test('student assignment rejects users that are not students', function () {
    $admin = User::where('role', 'admin')->first();
    $class = SchoolClass::first();
    $guru = User::where('role', 'guru')->first();

    $response = $this->actingAs($admin)->post(route('admin.data-akademik.siswa.store'), [
        'user_ids' => [$guru->id],
        'rombel' => $class->id,
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('error');
    expect(Student::where('user_id', $guru->id)->exists())->toBeFalse();
});

test('admin can update student and link parent account', function () {
    $admin = User::where('role', 'admin')->first();
    $student = Student::whereHas(
        'user',
        fn ($query) => $query->where('email', 'siswa@siakad.test')
    )->firstOrFail();

    $newParent = User::create([
        'name' => 'Orang Tua Baru',
        'email' => 'orangtuabaru@siakad.test',
        'password' => 'password',
        'role' => 'orangtua',
        'is_active' => true,
    ]);
    $newParent->parent()->create(['nik' => '1234567890123456']);

    $response = $this->actingAs($admin)->put(
        route('admin.data-akademik.siswa.update', $student),
        [
            'name' => 'Nama Siswa Baru',
            'nisn' => $student->nisn,
            'nis' => $student->nis,
            'gender' => 'P',
            'birth_place' => 'Malang',
            'birth_date' => '2008-05-01',
            'address' => 'Jl. Pengujian No. 1',
            'angkatan' => '2025',
            'parent_user_id' => $newParent->id,
            'parent_name' => 'Nama Ortu Baru',
            'parent_phone' => '081234567890',
        ]
    );

    $response->assertRedirect();

    $student->refresh();
    expect($student->user->name)->toBe('Nama Siswa Baru');
    expect($student->gender)->toBe('P');
    expect($student->birth_place)->toBe('Malang');
    expect($student->entry_year)->toBe('2025');
    expect($student->parent_user_id)->toBe($newParent->id);

    expect($newParent->fresh()->name)->toBe('Nama Ortu Baru');
    expect($newParent->parent->fresh()->phone)->toBe('081234567890');
    expect(StudentParent::where('student_id', $student->id)
        ->where('parent_id', $newParent->parent->id)
        ->where('is_primary', true)
        ->exists())->toBeTrue();
});

test('admin can create and activate academic year', function () {
    $admin = User::where('role', 'admin')->first();

    $response = $this->actingAs($admin)->post(route('admin.tahun-ajaran.store'), [
        'name' => '2026/2027',
        'start_date' => '2026-07-01',
        'end_date' => '2027-06-30',
    ]);

    $response->assertRedirect();
    $newYear = AcademicYear::where('name', '2026/2027')->first();
    expect($newYear)->not->toBeNull();

    $this->actingAs($admin)
        ->patch(route('admin.tahun-ajaran.activate', $newYear))
        ->assertRedirect();

    expect($newYear->fresh()->is_active)->toBeTrue();

    // Pastikan tahun ajaran sebelumnya otomatis nonaktif.
    $oldYear = AcademicYear::where('name', '2024/2025')->first();
    expect($oldYear->is_active)->toBeFalse();
});
