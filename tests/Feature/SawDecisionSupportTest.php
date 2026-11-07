<?php

use App\Models\Aspiration;
use App\Models\SawCriterion;
use App\Models\SawEvaluation;
use App\Models\User;
use App\Role;
use App\Services\SawCalculationService;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    // Ensure clean criteria for tests
    SawCriterion::query()->delete();
});

it('allows admins to manage SAW criteria and calculates total weight', function () {
    $admin = User::factory()->create(['role' => Role::Admin]);

    // 1. Create criteria C1 (benefit) & C2 (cost)
    $this->actingAs($admin)
        ->post(route('admin.saw.kriteria.store'), [
            'code' => 'C1',
            'name' => 'Tingkat Urgensi',
            'type' => 'benefit',
            'weight' => 0.60,
            'description' => 'Tingkat urgensi penanganan',
            'scale_min' => 1,
            'scale_max' => 5,
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('saw_criteria', [
        'code' => 'C1',
        'type' => 'benefit',
        'weight' => 0.60,
    ]);

    $this->actingAs($admin)
        ->post(route('admin.saw.kriteria.store'), [
            'code' => 'C2',
            'name' => 'Estimasi Biaya',
            'type' => 'cost',
            'weight' => 0.40,
            'scale_min' => 1,
            'scale_max' => 5,
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('saw_criteria', [
        'code' => 'C2',
        'type' => 'cost',
        'weight' => 0.40,
    ]);

    // 2. View criteria index
    $this->actingAs($admin)
        ->get(route('admin.saw.kriteria.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/KriteriaSaw')
            ->has('criteria', 2)
            ->where('totalWeight', 1)
            ->where('isValidTotal', true)
        );

    // 3. Update C1 weight
    $c1 = SawCriterion::where('code', 'C1')->firstOrFail();
    $this->actingAs($admin)
        ->patch(route('admin.saw.kriteria.update', $c1), [
            'code' => 'C1',
            'name' => 'Tingkat Urgensi & Keselamatan',
            'type' => 'benefit',
            'weight' => 0.70,
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('saw_criteria', [
        'id' => $c1->id,
        'name' => 'Tingkat Urgensi & Keselamatan',
        'weight' => 0.70,
    ]);

    // 4. Delete C2
    $c2 = SawCriterion::where('code', 'C2')->firstOrFail();
    $this->actingAs($admin)
        ->delete(route('admin.saw.kriteria.destroy', $c2))
        ->assertRedirect();

    $this->assertDatabaseMissing('saw_criteria', ['id' => $c2->id]);
});

it('denies non-admin users from configuring SAW criteria', function () {
    $student = User::factory()->create(['role' => Role::Mahasiswa]);
    $staff = User::factory()->create(['role' => Role::Kemahasiswaan]);

    $this->actingAs($student)
        ->get(route('admin.saw.kriteria.index'))
        ->assertForbidden();

    $this->actingAs($staff)
        ->post(route('admin.saw.kriteria.store'), [
            'code' => 'C1',
            'name' => 'Urgensi',
            'type' => 'benefit',
            'weight' => 0.5,
        ])
        ->assertForbidden();
});

it('allows staff and admins to evaluate aspirations on SAW criteria', function () {
    $staff = User::factory()->create(['role' => Role::Kemahasiswaan]);
    $aspiration = Aspiration::factory()->create();

    $c1 = SawCriterion::create([
        'code' => 'C1',
        'name' => 'Urgensi',
        'type' => 'benefit',
        'weight' => 0.6,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);
    $c2 = SawCriterion::create([
        'code' => 'C2',
        'name' => 'Biaya',
        'type' => 'cost',
        'weight' => 0.4,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);

    $this->actingAs($staff)
        ->post(route('kemahasiswaan.saw.evaluate', $aspiration), [
            'scores' => [
                $c1->id => 4,
                $c2->id => 2,
            ],
            'notes' => 'Telah ditinjau di lapangan.',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('saw_evaluations', [
        'aspiration_id' => $aspiration->id,
        'criterion_id' => $c1->id,
        'score' => 4.0,
        'evaluator_id' => $staff->id,
    ]);

    $this->assertDatabaseHas('saw_evaluations', [
        'aspiration_id' => $aspiration->id,
        'criterion_id' => $c2->id,
        'score' => 2.0,
    ]);
});

it('calculates mathematically accurate SAW normalization and preference rankings', function () {
    // 2 Criteria:
    // C1: Benefit (scale 1-5), w = 0.60
    // C2: Cost (scale 1-5), w = 0.40
    $c1 = SawCriterion::create([
        'code' => 'C1',
        'name' => 'Urgensi',
        'type' => 'benefit',
        'weight' => 0.60,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);
    $c2 = SawCriterion::create([
        'code' => 'C2',
        'name' => 'Biaya',
        'type' => 'cost',
        'weight' => 0.40,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);

    // 2 Aspirations:
    // Aspiration 1 (A1): C1 = 5, C2 = 1 (skor optimal)
    // Aspiration 2 (A2): C1 = 2, C2 = 4
    $a1 = Aspiration::factory()->create(['title' => 'Laporan A1']);
    $a2 = Aspiration::factory()->create(['title' => 'Laporan A2']);

    SawEvaluation::create(['aspiration_id' => $a1->id, 'criterion_id' => $c1->id, 'score' => 5]);
    SawEvaluation::create(['aspiration_id' => $a1->id, 'criterion_id' => $c2->id, 'score' => 1]);

    SawEvaluation::create(['aspiration_id' => $a2->id, 'criterion_id' => $c1->id, 'score' => 2]);
    SawEvaluation::create(['aspiration_id' => $a2->id, 'criterion_id' => $c2->id, 'score' => 4]);

    // SAW Formula:
    // C1 is Benefit: skala max = 5
    //   r11 = 5 / 5 = 1.0
    //   r21 = 2 / 5 = 0.4
    // C2 is Cost: skala min = 1
    //   r12 = 1 / 1 = 1.0
    //   r22 = 1 / 4 = 0.25
    // Preference V:
    //   V(A1) = (0.60 * 1.0) + (0.40 * 1.0) = 0.60 + 0.40 = 1.0000
    //   V(A2) = (0.60 * 0.4) + (0.40 * 0.25) = 0.24 + 0.10 = 0.3400
    // Ranking:
    //   Rank 1: A1 (V = 1.0000)
    //   Rank 2: A2 (V = 0.3400)

    $service = new SawCalculationService;
    $result = $service->calculate();

    expect($result['rankings'])->toHaveCount(2);

    $rank1 = $result['rankings'][0];
    $rank2 = $result['rankings'][1];

    expect($rank1['aspiration_id'])->toBe($a1->id);
    expect($rank1['rank'])->toBe(1);
    expect($rank1['preference_score'])->toBe(1.0);
    expect($rank1['normalized_scores'][$c1->id])->toBe(1.0);
    expect($rank1['normalized_scores'][$c2->id])->toBe(1.0);

    expect($rank2['aspiration_id'])->toBe($a2->id);
    expect($rank2['rank'])->toBe(2);
    expect($rank2['preference_score'])->toBe(0.34);
    expect($rank2['normalized_scores'][$c1->id])->toBe(0.4);
    expect($rank2['normalized_scores'][$c2->id])->toBe(0.25);
});

it('correctly calculates rankings with multiple aspirations and respects min/max formula', function () {
    // 5 Criteria (C1-C3 Benefit, C4-C5 Cost)
    $c1 = SawCriterion::create([
        'code' => 'C1',
        'name' => 'Urgensi',
        'type' => 'benefit',
        'weight' => 0.2,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);
    $c2 = SawCriterion::create([
        'code' => 'C2',
        'name' => 'Dampak',
        'type' => 'benefit',
        'weight' => 0.2,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);
    $c3 = SawCriterion::create([
        'code' => 'C3',
        'name' => 'Frekuensi',
        'type' => 'benefit',
        'weight' => 0.2,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);
    $c4 = SawCriterion::create([
        'code' => 'C4',
        'name' => 'Waktu',
        'type' => 'cost',
        'weight' => 0.2,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);
    $c5 = SawCriterion::create([
        'code' => 'C5',
        'name' => 'Biaya',
        'type' => 'cost',
        'weight' => 0.2,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);

    // Aspiration 1 (optimal): C1-C3 high (5), C4-C5 low (1)
    // Aspiration 2 (suboptimal): C1-C3 low (1), C4-C5 high (5)
    $a1 = Aspiration::factory()->create(['title' => 'Laporan Prioritas Tinggi']);
    $a2 = Aspiration::factory()->create(['title' => 'Laporan Prioritas Rendah']);

    foreach ([$c1, $c2, $c3] as $c) {
        SawEvaluation::create(['aspiration_id' => $a1->id, 'criterion_id' => $c->id, 'score' => 5]);
        SawEvaluation::create(['aspiration_id' => $a2->id, 'criterion_id' => $c->id, 'score' => 1]);
    }
    foreach ([$c4, $c5] as $c) {
        SawEvaluation::create(['aspiration_id' => $a1->id, 'criterion_id' => $c->id, 'score' => 1]);
        SawEvaluation::create(['aspiration_id' => $a2->id, 'criterion_id' => $c->id, 'score' => 5]);
    }

    $service = new SawCalculationService;
    $result = $service->calculate();

    expect($result['rankings'])->toHaveCount(2);
    $ranked1 = $result['rankings'][0];
    $ranked2 = $result['rankings'][1];

    // For A1:
    // C1-C3 (benefit): x_ij / max(x_j) = 5 / 5 = 1.0
    // C4-C5 (cost): min(x_j) / x_ij = 1 / 1 = 1.0
    // V = 5 * (0.2 * 1.0) = 1.0
    expect($ranked1['aspiration_id'])->toBe($a1->id);
    expect($ranked1['preference_score'])->toBe(1.0);
    expect($ranked1['priority_level'])->toBe('Sangat Tinggi (P1)');

    // For A2:
    // C1-C3 (benefit): x_ij / max(x_j) = 1 / 5 = 0.2
    // C4-C5 (cost): min(x_j) / x_ij = 1 / 5 = 0.2
    // V = 5 * (0.2 * 0.2) = 0.20
    expect($ranked2['aspiration_id'])->toBe($a2->id);
    expect($ranked2['preference_score'])->toBe(0.2);
    expect($ranked2['priority_level'])->toBe('Rendah (P4)');
    expect($ranked2['priority_badge'])->toBe('secondary');
});

it('renders the SAW ranking page and supports CSV export', function () {
    $admin = User::factory()->create(['role' => Role::Admin]);
    $staff = User::factory()->create(['role' => Role::Kemahasiswaan]);

    $c1 = SawCriterion::create([
        'code' => 'C1',
        'name' => 'Urgensi',
        'type' => 'benefit',
        'weight' => 1.0,
    ]);
    $aspiration = Aspiration::factory()->create(['title' => 'Laporan Prioritas Tinggi']);
    SawEvaluation::create(['aspiration_id' => $aspiration->id, 'criterion_id' => $c1->id, 'score' => 5]);

    // Admin access
    $this->actingAs($admin)
        ->get(route('admin.saw.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Saw/PerangkinganSaw')
            ->has('sawData.rankings', 1)
            ->where('sawData.rankings.0.rank', 1)
        );

    // Kemahasiswaan access
    $this->actingAs($staff)
        ->get(route('kemahasiswaan.saw.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Saw/PerangkinganSaw')
            ->where('userRole', 'kemahasiswaan')
        );

    // Excel/CSV export
    $response = $this->actingAs($admin)
        ->get(route('admin.saw.export'))
        ->assertOk();

    expect($response->headers->get('content-type'))->toContain('excel');
});
