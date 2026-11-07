<?php

namespace App\Http\Controllers\Kemahasiswaan;

use App\AspirationStatus;
use App\AspirationType;
use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use App\Models\SawCriterion;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AspirationController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::enum(AspirationStatus::class)],
            'type' => ['nullable', Rule::enum(AspirationType::class)],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $aspirations = Aspiration::query()
            ->filter($filters)
            ->with(['student:id,name,student_number,program'])
            ->latest('created_at')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Aspiration $aspiration): array => $this->operationalData($aspiration));

        return Inertia::render('Kemahasiswaan/DaftarLaporan', [
            'filters' => $filters,
            'aspirations' => $aspirations,
        ]);
    }

    public function completed(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $aspirations = Aspiration::query()
            ->where('status', AspirationStatus::Selesai->value)
            ->filter($filters)
            ->with('student:id,name,student_number,program')
            ->latest('resolved_at')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Aspiration $aspiration): array => $this->operationalData($aspiration));

        return Inertia::render('Kemahasiswaan/LaporanSelesai', [
            'filters' => $filters,
            'aspirations' => $aspirations,
        ]);
    }

    public function exportCsv(Request $request): HttpResponse
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::enum(AspirationStatus::class)],
            'type' => ['nullable', Rule::enum(AspirationType::class)],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $aspirations = Aspiration::query()
            ->filter($filters)
            ->with(['student:id,name,student_number,program'])
            ->latest('created_at')
            ->get();

        $content = view('exports.aspirations-excel', [
            'aspirations' => $aspirations,
            'subtitle' => 'Daftar Seluruh Laporan & Pengaduan Masuk Kemahasiswaan',
        ])->render();

        return response($content, 200, [
            'Content-Type' => 'application/vnd.ms-excel; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="daftar-laporan-kemahasiswaan-'.now()->format('Ymd-His').'.xls"',
        ]);
    }

    public function exportPdf(Request $request): HttpResponse
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::enum(AspirationStatus::class)],
            'type' => ['nullable', Rule::enum(AspirationType::class)],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $aspirations = Aspiration::query()
            ->filter($filters)
            ->with(['student:id,name,student_number,program'])
            ->latest('created_at')
            ->get();

        $pdf = Pdf::loadView('exports.aspirations-pdf', [
            'aspirations' => $aspirations,
            'title' => 'Daftar Laporan Aspirasi & Pengaduan',
            'subtitle' => 'Data Pengaduan Kemahasiswaan',
        ])->setPaper('a4', 'landscape');

        return $pdf->download('daftar-laporan-kemahasiswaan-'.now()->format('Ymd-His').'.pdf');
    }

    public function exportCompletedCsv(Request $request): HttpResponse
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $aspirations = Aspiration::query()
            ->where('status', AspirationStatus::Selesai->value)
            ->filter($filters)
            ->with(['student:id,name,student_number,program'])
            ->latest('resolved_at')
            ->get();

        $content = view('exports.aspirations-excel', [
            'aspirations' => $aspirations,
            'subtitle' => 'Arsip Seluruh Laporan yang Telah Selesai Ditangani',
        ])->render();

        return response($content, 200, [
            'Content-Type' => 'application/vnd.ms-excel; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="arsip-laporan-selesai-'.now()->format('Ymd-His').'.xls"',
        ]);
    }

    public function exportCompletedPdf(Request $request): HttpResponse
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $aspirations = Aspiration::query()
            ->where('status', AspirationStatus::Selesai->value)
            ->filter($filters)
            ->with(['student:id,name,student_number,program'])
            ->latest('resolved_at')
            ->get();

        $pdf = Pdf::loadView('exports.aspirations-pdf', [
            'aspirations' => $aspirations,
            'title' => 'Laporan Pengaduan Selesai',
            'subtitle' => 'Data Arsip Laporan yang Telah Selesai Ditangani',
        ])->setPaper('a4', 'landscape');

        return $pdf->download('arsip-laporan-selesai-'.now()->format('Ymd-His').'.pdf');
    }

    public function show(Aspiration $aspiration): Response
    {
        $aspiration->load([
            'student:id,name,student_number,program',
            'followUps' => fn ($query) => $query->latest()->with('staff:id,name'),
            'sawEvaluations.criterion',
        ]);

        return Inertia::render('Kemahasiswaan/DetailLaporan', [
            'aspiration' => $this->operationalData($aspiration, true),
            'sawCriteria' => SawCriterion::query()->orderBy('code')->get(),
        ]);
    }

    /** @return array<string, mixed> */
    private function operationalData(Aspiration $aspiration, bool $includeHistory = false): array
    {
        $data = [
            'id' => $aspiration->id,
            'tracking_number' => $aspiration->tracking_number,
            'type' => $aspiration->type->value,
            'title' => $aspiration->title,
            'category' => $aspiration->category,
            'subcategory' => $aspiration->subcategory,
            'body' => $aspiration->body,
            'is_anonymous' => $aspiration->is_anonymous,
            'reporter' => $aspiration->is_anonymous ? null : [
                'name' => $aspiration->student?->name,
                'student_number' => $aspiration->student?->student_number,
                'program' => $aspiration->student?->program,
            ],
            'status' => $aspiration->status->value,
            'priority' => $aspiration->priority,
            'created_at' => $aspiration->created_at,
            'resolved_at' => $aspiration->resolved_at,
            'rejection_reason' => $aspiration->rejection_reason,
            'resolution_note' => $aspiration->resolution_note,
            'has_attachment' => $aspiration->attachment_path !== null,
            'saw_evaluations' => $aspiration->sawEvaluations->map(fn ($eval): array => [
                'criterion_id' => $eval->criterion_id,
                'score' => (float) $eval->score,
                'notes' => $eval->notes,
            ])->all(),
        ];

        if ($includeHistory) {
            $data['follow_ups'] = $aspiration->followUps->map(fn ($followUp): array => [
                'status' => $followUp->status->value,
                'response' => $followUp->response,
                'action' => $followUp->action,
                'staff_name' => $followUp->staff?->name,
                'created_at' => $followUp->created_at,
            ])->all();
        }

        return $data;
    }
}
