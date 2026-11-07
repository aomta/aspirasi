<?php

namespace App\Http\Controllers;

use App\AspirationStatus;
use App\AspirationType;
use App\Models\SawCriterion;
use App\Services\SawCalculationService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class SawRankingController extends Controller
{
    public function __construct(
        protected SawCalculationService $sawService,
    ) {}

    public function index(Request $request): Response
    {
        $filters = $this->validateFilters($request);
        $sawData = $this->sawService->calculate($filters);

        $user = $request->user();
        $role = $user?->role?->value ?? 'admin';

        return Inertia::render('Saw/PerangkinganSaw', [
            'filters' => $filters,
            'sawData' => $sawData,
            'userRole' => $role,
        ]);
    }

    public function exportCsv(Request $request): HttpResponse
    {
        $filters = $this->validateFilters($request);
        $sawData = $this->sawService->calculate($filters);
        $rankings = $sawData['rankings'] ?? [];
        $criteria = SawCriterion::query()->orderBy('code')->get();

        $content = view('exports.saw-ranking-excel', [
            'sawData' => $sawData,
            'rankings' => $rankings,
            'criteria' => $criteria,
        ])->render();

        return response($content, 200, [
            'Content-Type' => 'application/vnd.ms-excel; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="perangkingan-prioritas-saw-'.now()->format('Ymd-His').'.xls"',
        ]);
    }

    public function exportPdf(Request $request): HttpResponse
    {
        $filters = $this->validateFilters($request);
        $sawData = $this->sawService->calculate($filters);
        $rankings = $sawData['rankings'] ?? [];
        $criteria = SawCriterion::query()->orderBy('code')->get();

        $pdf = Pdf::loadView('exports.saw-ranking-pdf', [
            'sawData' => $sawData,
            'rankings' => $rankings,
            'criteria' => $criteria,
            'title' => 'Laporan Hasil Perhitungan Prioritas SAW',
        ])->setPaper('a4', 'landscape');

        return $pdf->download('laporan-prioritas-saw-'.now()->format('Ymd-His').'.pdf');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateFilters(Request $request): array
    {
        return $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::enum(AspirationStatus::class)],
            'type' => ['nullable', Rule::enum(AspirationType::class)],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);
    }
}
