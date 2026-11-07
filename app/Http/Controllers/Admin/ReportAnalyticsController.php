<?php

namespace App\Http\Controllers\Admin;

use App\AspirationStatus;
use App\AspirationType;
use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class ReportAnalyticsController extends Controller
{
    public function recap(Request $request): InertiaResponse
    {
        $filters = $this->validateFilters($request);
        $aspirations = Aspiration::query()->filter($filters);

        return Inertia::render('Admin/RekapStatistik', [
            'filters' => $filters,
            'summary' => [
                'total' => (clone $aspirations)->count(),
                'byCategory' => (clone $aspirations)->select('category')->selectRaw('COUNT(*) as total')
                    ->groupBy('category')->orderByDesc('total')->get(),
                'byStatus' => (clone $aspirations)->select('status')->selectRaw('COUNT(*) as total')
                    ->groupBy('status')->orderByDesc('total')->get(),
                'byType' => (clone $aspirations)->select('type')->selectRaw('COUNT(*) as total')
                    ->groupBy('type')->orderByDesc('total')->get(),
                'byProgram' => $this->profileDistribution(clone $aspirations, 'program'),
                'byFaculty' => [],
                'byPeriod' => (clone $aspirations)->selectRaw($this->periodExpression().' as period')
                    ->selectRaw('COUNT(*) as total')->groupBy('period')->orderBy('period')->get(),
            ],
            'aspirations' => (clone $aspirations)->with('student:id,name,student_number,program')
                ->latest('created_at')->paginate(20)->withQueryString(),
        ]);
    }

    public function statistics(Request $request): InertiaResponse
    {
        $filters = $this->validateFilters($request);
        $aspirations = Aspiration::query()->filter($filters);
        $total = (clone $aspirations)->count();
        $completed = (clone $aspirations)->where('status', AspirationStatus::Selesai->value)->count();
        $driver = DB::connection()->getDriverName();
        $durationExpression = $driver === 'sqlite'
            ? 'AVG((julianday(resolved_at) - julianday(created_at)) * 24)'
            : 'AVG(TIMESTAMPDIFF(HOUR, created_at, resolved_at))';

        return Inertia::render('Admin/RekapStatistik', [
            'filters' => $filters,
            'analytics' => [
                'total' => $total,
                'completed' => $completed,
                'completion_percentage' => $total === 0 ? 0 : round(($completed / $total) * 100, 1),
                'average_resolution_hours' => (float) ((clone $aspirations)->whereNotNull('resolved_at')
                    ->selectRaw($durationExpression.' as average_hours')->value('average_hours') ?? 0),
                'byCategory' => (clone $aspirations)->select('category')->selectRaw('COUNT(*) as total')
                    ->groupBy('category')->orderByDesc('total')->get(),
                'byStatus' => (clone $aspirations)->select('status')->selectRaw('COUNT(*) as total')
                    ->groupBy('status')->get(),
                'byType' => (clone $aspirations)->select('type')->selectRaw('COUNT(*) as total')
                    ->groupBy('type')->get(),
                'byProgram' => $this->profileDistribution(clone $aspirations, 'program'),
                'byFaculty' => [],
                'byPeriod' => (clone $aspirations)->selectRaw($this->periodExpression().' as period')
                    ->selectRaw('COUNT(*) as total')->groupBy('period')->orderBy('period')->get(),
            ],
        ]);
    }

    public function exportCsv(Request $request): HttpResponse
    {
        $filters = $this->validateFilters($request);
        $aspirations = Aspiration::query()->filter($filters)
            ->with('student:id,name,student_number,program')
            ->orderBy('created_at')
            ->get();

        $content = view('exports.aspirations-excel', [
            'aspirations' => $aspirations,
            'subtitle' => 'Rekapitulasi Data Seluruh Aspirasi & Pengaduan Kampus',
        ])->render();

        return response($content, 200, [
            'Content-Type' => 'application/vnd.ms-excel; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="rekapitulasi-aspirasi-'.now()->format('Ymd-His').'.xls"',
        ]);
    }

    public function exportPdf(Request $request): HttpResponse
    {
        $filters = $this->validateFilters($request);
        $aspirations = Aspiration::query()->filter($filters)
            ->with('student:id,name,student_number,program')
            ->orderBy('created_at')
            ->get();

        $pdf = Pdf::loadView('exports.aspirations-pdf', [
            'aspirations' => $aspirations,
            'title' => 'Rekapitulasi Data Aspirasi & Pengaduan',
            'subtitle' => 'Laporan Rekapitulasi Menyeluruh Aspirasi Kampus',
        ])->setPaper('a4', 'landscape');

        return $pdf->download('rekapitulasi-aspirasi-'.now()->format('Ymd-His').'.pdf');
    }

    /** @return array<string, mixed> */
    private function validateFilters(Request $request): array
    {
        return $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::enum(AspirationStatus::class)],
            'type' => ['nullable', Rule::enum(AspirationType::class)],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
            'program' => ['nullable', 'string', 'max:255'],
        ]);
    }

    private function periodExpression(): string
    {
        return DB::connection()->getDriverName() === 'sqlite'
            ? "strftime('%Y-%m', created_at)"
            : "DATE_FORMAT(created_at, '%Y-%m')";
    }

    /** @return Collection<int, object> */
    private function profileDistribution(Builder $query, string $field): Collection
    {
        return $query
            ->join('users', 'users.id', '=', 'aspirations.user_id')
            ->whereNotNull('users.'.$field)
            ->select('users.'.$field.' as label')
            ->selectRaw('COUNT(aspirations.id) as total')
            ->groupBy('users.'.$field)
            ->orderByDesc('total')
            ->get();
    }
}
