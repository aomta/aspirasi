<?php

namespace App\Http\Controllers\Mahasiswa;

use App\AspirationStatus;
use App\AspirationType;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAspirationRequest;
use App\Models\Aspiration;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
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

        /** @var User $user */
        $user = $request->user();

        return Inertia::render('Mahasiswa/AspirasiSaya', [
            'filters' => $filters,
            'aspirations' => $user->aspirations()
                ->filter($filters)
                ->withCount('followUps')
                ->latest('created_at')
                ->paginate(15)
                ->withQueryString(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Mahasiswa/FormAspirasi', [
            'types' => AspirationType::cases(),
            'categories' => [
                'Akademik', 'Fasilitas', 'Keuangan', 'Kemahasiswaan',
                'Organisasi/Kegiatan', 'Pelayanan', 'Teknologi/Sistem Informasi', 'Lainnya',
            ],
        ]);
    }

    public function store(StoreAspirationRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();
        $attachmentPath = $request->file('attachment')?->store('aspirations', 'local');

        $aspiration = DB::transaction(function () use ($user, $validated, $attachmentPath): Aspiration {
            $aspiration = $user->aspirations()->create([
                'tracking_number' => 'ASP-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                'type' => $validated['type'],
                'title' => $validated['title'],
                'category' => $validated['category'],
                'subcategory' => $validated['subcategory'] ?? null,
                'body' => $validated['body'],
                'is_anonymous' => $validated['is_anonymous'],
                'attachment_path' => $attachmentPath,
                'status' => AspirationStatus::Menunggu,
            ]);

            $aspiration->followUps()->create([
                'status' => AspirationStatus::Menunggu,
                'response' => 'Laporan berhasil diterima dan menunggu peninjauan.',
            ]);

            return $aspiration;
        });

        return redirect()->route('mahasiswa.aspirasi')->with([
            'success' => 'Laporan berhasil dikirim.',
            'tracking_number' => $aspiration->tracking_number,
        ]);
    }

    public function show(Request $request, Aspiration $aspiration): Response
    {
        /** @var User $user */
        $user = $request->user();
        abort_unless($aspiration->user_id === $user->id, 404);

        $aspiration->load(['followUps' => fn ($query) => $query->latest()->with('staff:id,name')]);

        return Inertia::render('Mahasiswa/DetailAspirasi', [
            'aspiration' => [
                'id' => $aspiration->id,
                'tracking_number' => $aspiration->tracking_number,
                'type' => $aspiration->type->value,
                'title' => $aspiration->title,
                'category' => $aspiration->category,
                'subcategory' => $aspiration->subcategory,
                'body' => $aspiration->body,
                'is_anonymous' => $aspiration->is_anonymous,
                'status' => $aspiration->status->value,
                'created_at' => $aspiration->created_at,
                'resolved_at' => $aspiration->resolved_at,
                'rejection_reason' => $aspiration->rejection_reason,
                'resolution_note' => $aspiration->resolution_note,
                'has_attachment' => $aspiration->attachment_path !== null,
                'follow_ups' => $aspiration->followUps->map(fn ($followUp): array => [
                    'status' => $followUp->status->value,
                    'response' => $followUp->response,
                    'action' => $followUp->action,
                    'created_at' => $followUp->created_at,
                ])->all(),
            ],
        ]);
    }
}
