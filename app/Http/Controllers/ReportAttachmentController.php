<?php

namespace App\Http\Controllers;

use App\Models\Aspiration;
use App\Models\FollowUp;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportAttachmentController extends Controller
{
    public function aspiration(Request $request, Aspiration $aspiration): StreamedResponse
    {
        /** @var User $user */
        $user = $request->user();
        abort_unless(
            $user->hasRole('admin', 'kemahasiswaan') || $aspiration->user_id === $user->id,
            404,
        );
        abort_if($aspiration->attachment_path === null, 404);

        return $this->download($aspiration->attachment_path);
    }

    public function evidence(Request $request, Aspiration $aspiration, FollowUp $followUp): StreamedResponse
    {
        /** @var User $user */
        $user = $request->user();
        abort_unless($followUp->aspiration_id === $aspiration->id, 404);
        abort_unless(
            $user->hasRole('admin', 'kemahasiswaan') || $aspiration->user_id === $user->id,
            404,
        );
        abort_if($followUp->evidence_path === null, 404);

        return $this->download($followUp->evidence_path);
    }

    private function download(string $path): StreamedResponse
    {
        abort_unless(Storage::disk('local')->exists($path), 404);

        $stream = Storage::disk('local')->readStream($path);

        if (! is_resource($stream)) {
            throw new RuntimeException('The requested report attachment could not be opened.');
        }

        return response()->streamDownload(function () use ($stream): void {
            fpassthru($stream);
            fclose($stream);
        }, basename($path));
    }
}
