<?php

namespace App\Http\Controllers;

use App\AspirationStatus;
use App\Models\Aspiration;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function mahasiswa(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $aspirations = Aspiration::query()->whereBelongsTo($user, 'student');

        return Inertia::render('Mahasiswa/Dashboard', [
            'stats' => [
                'total' => (clone $aspirations)->count(),
                ...$this->counts(clone $aspirations),
            ],
            'latestAspirations' => $user->aspirations()
                ->latest('created_at')
                ->limit(5)
                ->get(['id', 'tracking_number', 'title', 'type', 'category', 'status', 'created_at']),
        ]);
    }

    public function kemahasiswaan(): Response
    {
        $statusCounts = $this->counts(Aspiration::query());

        return Inertia::render('Kemahasiswaan/Dashboard', [
            'stats' => $statusCounts,
            'categories' => Aspiration::query()
                ->select('category')
                ->selectRaw('COUNT(*) as total')
                ->groupBy('category')
                ->orderByDesc('total')
                ->get(),
            'latestAspirations' => $this->staffReportList(Aspiration::query()->with('student:id,name')
                ->latest('created_at')->limit(5)->get()),
            'needsAction' => $this->staffReportList(
                Aspiration::query()->with('student:id,name')
                    ->whereIn('status', [AspirationStatus::Menunggu->value, AspirationStatus::Diproses->value])
                    ->oldest('created_at')->limit(5)->get(),
            ),
        ]);
    }

    public function admin(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalUsers' => User::count(),
                'students' => User::where('role', 'mahasiswa')->count(),
                'staff' => User::where('role', 'kemahasiswaan')->count(),
                'totalAspirations' => Aspiration::count(),
                'statuses' => $this->counts(Aspiration::query()),
                'categories' => Aspiration::query()->select('category')->selectRaw('COUNT(*) as total')
                    ->groupBy('category')->orderByDesc('total')->get(),
            ],
            'latestAspirations' => Aspiration::query()
                ->with('student:id,name,student_number')
                ->latest('created_at')->limit(8)->get(),
        ]);
    }

    /**
     * @return array<string, int>
     */
    private function counts(Builder $query): array
    {
        $counts = $query->select('status')->selectRaw('COUNT(*) as total')->groupBy('status')
            ->pluck('total', 'status')->all();

        return collect(AspirationStatus::cases())
            ->mapWithKeys(fn (AspirationStatus $status): array => [$status->value => (int) ($counts[$status->value] ?? 0)])
            ->all();
    }

    /** @return list<array<string, mixed>> */
    private function staffReportList(iterable $aspirations): array
    {
        return collect($aspirations)->map(fn (Aspiration $aspiration): array => [
            'id' => $aspiration->id,
            'tracking_number' => $aspiration->tracking_number,
            'title' => $aspiration->title,
            'type' => $aspiration->type->value,
            'category' => $aspiration->category,
            'status' => $aspiration->status->value,
            'is_anonymous' => $aspiration->is_anonymous,
            'reporter_name' => $aspiration->is_anonymous ? null : $aspiration->student?->name,
            'created_at' => $aspiration->created_at,
        ])->all();
    }
}
