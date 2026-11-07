<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>{{ $title ?? 'Laporan Aspirasi & Pengaduan' }}</title>
    <style>
        @page {
            margin: 15mm 15mm 18mm 15mm;
            size: a4 landscape;
        }
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-size: 8.5pt;
            color: #1e293b;
            line-height: 1.35;
        }
        .header-table {
            width: 100%;
            border-bottom: 2px solid #2563eb;
            padding-bottom: 10px;
            margin-bottom: 12px;
        }
        .header-title {
            font-size: 13pt;
            font-weight: bold;
            color: #1e3a8a;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .header-subtitle {
            font-size: 9pt;
            color: #475569;
            margin-top: 2px;
        }
        .meta-info {
            font-size: 8pt;
            color: #64748b;
            text-align: right;
        }
        .summary-box {
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 7px 12px;
            margin-bottom: 12px;
            font-size: 8pt;
        }
        table.data-table {
            width: 100%;
            border-collapse: collapse;
        }
        table.data-table th {
            background-color: #f1f5f9;
            color: #0f172a;
            font-weight: bold;
            font-size: 7.5pt;
            text-transform: uppercase;
            border: 1px solid #cbd5e1;
            padding: 6px 4px;
            text-align: center;
        }
        table.data-table td {
            border: 1px solid #e2e8f0;
            padding: 5px;
            font-size: 7.5pt;
            vertical-align: middle;
        }
        table.data-table tr:nth-child(even) {
            background-color: #f8fafc;
        }
        .footer {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            font-size: 7.5pt;
            color: #94a3b8;
            border-top: 1px solid #e2e8f0;
            padding-top: 4px;
            text-align: right;
        }
        .text-center { text-align: center; }
        .font-mono { font-family: 'Courier New', Courier, monospace; }
        .font-bold { font-weight: bold; }
    </style>
</head>
<body>
    <table class="header-table">
        <tr>
            <td style="vertical-align: middle;">
                <div class="header-title">Sistem Informasi Pengelolaan Aspirasi Mahasiswa</div>
                <div class="header-subtitle">{{ $subtitle ?? 'Rekapitulasi Data Aspirasi & Pengaduan Masuk' }}</div>
            </td>
            <td class="meta-info" style="vertical-align: middle;">
                <div><strong>Tanggal Ekspor:</strong> {{ now()->translatedFormat('d F Y, H:i') }} WIB</div>
                <div><strong>Dicetak Oleh:</strong> {{ auth()->user()->name ?? 'Petugas / Administrator' }}</div>
            </td>
        </tr>
    </table>

    <div class="summary-box">
        <strong>Total Data Laporan:</strong> {{ count($aspirations) }} data ditemukan.
    </div>

    <table class="data-table">
        <thead>
            <tr>
                <th style="width: 25px;">No</th>
                <th style="width: 75px;">No. Tiket</th>
                <th>Judul Laporan</th>
                <th style="width: 60px;">Jenis</th>
                <th style="width: 85px;">Kategori</th>
                <th style="width: 65px;">Status</th>
                <th style="width: 110px;">Pelapor</th>
                <th style="width: 85px;">Program Studi</th>
                <th style="width: 80px;">Tgl Masuk</th>
                <th style="width: 80px;">Tgl Selesai</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($aspirations as $index => $item)
                <tr>
                    <td class="text-center font-bold">{{ $index + 1 }}</td>
                    <td class="text-center font-mono font-bold" style="color: #2563eb;">{{ $item->tracking_number }}</td>
                    <td>
                        <div class="font-bold">{{ $item->title }}</div>
                    </td>
                    <td class="text-center" style="text-transform: capitalize;">{{ $item->type instanceof \BackedEnum ? $item->type->value : $item->type }}</td>
                    <td>{{ $item->category }}</td>
                    <td class="text-center" style="text-transform: capitalize; font-weight: bold;">{{ $item->status instanceof \BackedEnum ? $item->status->value : $item->status }}</td>
                    <td>
                        @if ($item->is_anonymous)
                            <em style="color: #64748b;">Anonim</em>
                        @else
                            {{ $item->student?->name ?? '-' }}<br>
                            <span class="font-mono" style="font-size: 7pt; color: #64748b;">{{ $item->student?->student_number ?? '' }}</span>
                        @endif
                    </td>
                    <td>{{ $item->is_anonymous ? '-' : ($item->student?->program ?? '-') }}</td>
                    <td class="text-center">{{ $item->created_at?->format('d/m/Y H:i') ?? '-' }}</td>
                    <td class="text-center">{{ $item->resolved_at?->format('d/m/Y H:i') ?? '-' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="10" class="text-center" style="padding: 16px; color: #64748b;">
                        Tidak ada data laporan yang tersedia.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div class="footer">
        Dokumen resmi rekaman rekapitulasi data aspirasi kampus &bull; Dicetak otomatis melalui Sistem Aspirasi Kampus
    </div>
</body>
</html>
