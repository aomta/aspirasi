<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>{{ $title ?? 'Laporan Prioritas SAW' }}</title>
    <style>
        @page {
            margin: 15mm 15mm 18mm 15mm;
            size: a4 landscape;
        }
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-size: 9pt;
            color: #1e293b;
            line-height: 1.35;
        }
        .header-table {
            width: 100%;
            border-bottom: 2px solid #2563eb;
            padding-bottom: 10px;
            margin-bottom: 14px;
        }
        .header-title {
            font-size: 14pt;
            font-weight: bold;
            color: #1e3a8a;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .header-subtitle {
            font-size: 9pt;
            color: #475569;
            margin-top: 3px;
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
            padding: 8px 12px;
            margin-bottom: 12px;
            font-size: 8pt;
        }
        table.data-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 8px;
        }
        table.data-table th {
            background-color: #f1f5f9;
            color: #0f172a;
            font-weight: bold;
            font-size: 8pt;
            text-transform: uppercase;
            border: 1px solid #cbd5e1;
            padding: 6px 5px;
            text-align: center;
        }
        table.data-table td {
            border: 1px solid #e2e8f0;
            padding: 5px;
            font-size: 8pt;
            vertical-align: middle;
        }
        table.data-table tr:nth-child(even) {
            background-color: #f8fafc;
        }
        .badge {
            display: inline-block;
            padding: 2px 6px;
            font-size: 7.5pt;
            font-weight: bold;
            border-radius: 4px;
            text-align: center;
        }
        .badge-p1 { background-color: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
        .badge-p2 { background-color: #fef3c7; color: #92400e; border: 1px solid #fde68a; }
        .badge-p3 { background-color: #e0f2fe; color: #075985; border: 1px solid #bae6fd; }
        .badge-p4 { background-color: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; }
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
                <div class="header-subtitle">Hasil Perhitungan & Pemeringkatan Prioritas SAW (Simple Additive Weighting)</div>
            </td>
            <td class="meta-info" style="vertical-align: middle;">
                <div><strong>Tanggal Ekspor:</strong> {{ now()->translatedFormat('d F Y, H:i') }} WIB</div>
                <div><strong>Dicetak Oleh:</strong> {{ auth()->user()->name ?? 'Petugas / Administrator' }}</div>
            </td>
        </tr>
    </table>

    <div class="summary-box">
        <strong>Ringkasan Penilaian:</strong> Total Laporan Ternilai: <strong>{{ count($rankings) }}</strong> | Total Kriteria: <strong>{{ count($criteria) }}</strong> | Status Bobot: <strong>{{ $sawData['is_valid_weights'] ? 'Valid (100%)' : 'Perlu Penyesuaian' }}</strong>
    </div>

    <table class="data-table">
        <thead>
            <tr>
                <th style="width: 25px;">Rank</th>
                <th style="width: 75px;">No. Tiket</th>
                <th>Judul Laporan & Kategori</th>
                <th style="width: 55px;">Status</th>
                @foreach ($criteria as $criterion)
                    <th style="width: 45px;">
                        {{ $criterion->code }}<br>
                        <span style="font-size: 6.5pt; font-weight: normal;">(w={{ $criterion->weight }})</span>
                    </th>
                @endforeach
                <th style="width: 60px;">Skor (V)</th>
                <th style="width: 100px;">Tingkat Prioritas</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($rankings as $item)
                <tr>
                    <td class="text-center font-bold">{{ $item['rank'] }}</td>
                    <td class="text-center font-mono font-bold" style="color: #2563eb;">{{ $item['tracking_number'] }}</td>
                    <td>
                        <div class="font-bold">{{ $item['title'] }}</div>
                        <div style="font-size: 7pt; color: #64748b;">
                            {{ $item['type'] }} &bull; {{ $item['category'] }}
                            @if (!empty($item['reporter_name']))
                                &bull; {{ $item['reporter_name'] }}
                            @else
                                &bull; <em>Anonim</em>
                            @endif
                        </div>
                    </td>
                    <td class="text-center">
                        <span style="text-transform: capitalize; font-size: 7.5pt;">{{ $item['status'] }}</span>
                    </td>
                    @foreach ($criteria as $criterion)
                        <td class="text-center font-mono">
                            <span style="font-size: 7pt; color: #64748b;">{{ $item['raw_scores'][$criterion->id] ?? 0 }}</span>
                            <br>
                            <strong style="color: #0f172a;">{{ number_format($item['normalized_scores'][$criterion->id] ?? 0, 2) }}</strong>
                        </td>
                    @endforeach
                    <td class="text-center font-mono font-bold" style="font-size: 9pt; color: #1d4ed8;">
                        {{ number_format($item['preference_score'], 4) }}
                    </td>
                    <td class="text-center">
                        @php
                            $badgeClass = 'badge-p4';
                            if (str_contains($item['priority_level'], 'P1')) {
                                $badgeClass = 'badge-p1';
                            } elseif (str_contains($item['priority_level'], 'P2')) {
                                $badgeClass = 'badge-p2';
                            } elseif (str_contains($item['priority_level'], 'P3')) {
                                $badgeClass = 'badge-p3';
                            }
                        @endphp
                        <span class="badge {{ $badgeClass }}">{{ $item['priority_level'] }}</span>
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="{{ 6 + count($criteria) }}" class="text-center" style="padding: 16px; color: #64748b;">
                        Tidak ada data laporan yang memenuhi kriteria / filter yang dipilih.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div class="footer">
        Halaman dokumen hasil komputasi Sistem Pendukung Keputusan SAW &bull; Dicetak otomatis melalui Sistem Aspirasi Kampus
    </div>
</body>
</html>
