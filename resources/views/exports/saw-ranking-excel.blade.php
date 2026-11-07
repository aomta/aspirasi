<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <style>
        .title-kop {
            font-family: Arial, sans-serif;
            font-size: 15pt;
            font-weight: bold;
            color: #1e3a8a;
            text-align: left;
        }
        .subtitle-kop {
            font-family: Arial, sans-serif;
            font-size: 10pt;
            color: #475569;
            text-align: left;
        }
        .meta-label {
            font-family: Arial, sans-serif;
            font-size: 9pt;
            font-weight: bold;
            color: #334155;
            background-color: #f1f5f9;
        }
        .meta-val {
            font-family: Arial, sans-serif;
            font-size: 9pt;
            color: #1e293b;
        }
        .th-main {
            font-family: Arial, sans-serif;
            font-size: 9.5pt;
            font-weight: bold;
            color: #ffffff;
            background-color: #1e40af;
            border: 0.5pt solid #1e3a8a;
            text-align: center;
            vertical-align: middle;
            padding: 8px 5px;
        }
        .th-crit {
            font-family: Arial, sans-serif;
            font-size: 9pt;
            font-weight: bold;
            color: #ffffff;
            background-color: #2563eb;
            border: 0.5pt solid #1d4ed8;
            text-align: center;
            vertical-align: middle;
        }
        .th-norm {
            font-family: Arial, sans-serif;
            font-size: 9pt;
            font-weight: bold;
            color: #ffffff;
            background-color: #0284c7;
            border: 0.5pt solid #0369a1;
            text-align: center;
            vertical-align: middle;
        }
        .td-regular {
            font-family: Arial, sans-serif;
            font-size: 9pt;
            color: #0f172a;
            border: 0.5pt solid #cbd5e1;
            vertical-align: middle;
        }
        .td-center {
            font-family: Arial, sans-serif;
            font-size: 9pt;
            color: #0f172a;
            border: 0.5pt solid #cbd5e1;
            text-align: center;
            vertical-align: middle;
        }
        .td-num {
            font-family: Consolas, "Courier New", monospace;
            font-size: 9pt;
            border: 0.5pt solid #cbd5e1;
            text-align: center;
            vertical-align: middle;
            mso-number-format: "\@";
        }
        .td-score {
            font-family: Consolas, "Courier New", monospace;
            font-size: 9.5pt;
            font-weight: bold;
            color: #1e40af;
            background-color: #eff6ff;
            border: 0.5pt solid #cbd5e1;
            text-align: center;
            vertical-align: middle;
            mso-number-format: "0\.0000";
        }
        .badge-p1 {
            font-family: Arial, sans-serif;
            font-weight: bold;
            font-size: 8.5pt;
            color: #991b1b;
            background-color: #fee2e2;
            border: 0.5pt solid #fca5a5;
            text-align: center;
        }
        .badge-p2 {
            font-family: Arial, sans-serif;
            font-weight: bold;
            font-size: 8.5pt;
            color: #92400e;
            background-color: #fef3c7;
            border: 0.5pt solid #fcd34d;
            text-align: center;
        }
        .badge-p3 {
            font-family: Arial, sans-serif;
            font-weight: bold;
            font-size: 8.5pt;
            color: #075985;
            background-color: #e0f2fe;
            border: 0.5pt solid #7dd3fc;
            text-align: center;
        }
        .badge-p4 {
            font-family: Arial, sans-serif;
            font-weight: bold;
            font-size: 8.5pt;
            color: #475569;
            background-color: #f1f5f9;
            border: 0.5pt solid #cbd5e1;
            text-align: center;
        }
    </style>
</head>
<body>
    @php
        $totalCols = 8 + (count($criteria) * 2);
    @endphp
    <table border="0" cellpadding="0" cellspacing="0">
        <!-- Header Kop -->
        <tr>
            <td colspan="{{ $totalCols }}" class="title-kop">SISTEM INFORMASI PENGELOLAAN ASPIRASI MAHASISWA</td>
        </tr>
        <tr>
            <td colspan="{{ $totalCols }}" class="subtitle-kop">Laporan Hasil Perhitungan & Pemeringkatan Prioritas Metode SAW (Simple Additive Weighting)</td>
        </tr>
        <tr><td colspan="{{ $totalCols }}"></td></tr>

        <!-- Metadata Tabel -->
        <tr>
            <td class="meta-label">Tanggal Cetak:</td>
            <td class="meta-val" colspan="3">{{ now()->translatedFormat('d F Y, H:i') }} WIB</td>
            <td class="meta-label">Total Laporan:</td>
            <td class="meta-val" colspan="2">{{ count($rankings) }} Laporan</td>
            <td class="meta-label">Status Bobot:</td>
            <td class="meta-val" colspan="{{ max(1, $totalCols - 8) }}">{{ $sawData['is_valid_weights'] ? 'Valid (1.00 / 100%)' : 'Perlu Penyesuaian' }}</td>
        </tr>
        <tr>
            <td class="meta-label">Operator / Cetak:</td>
            <td class="meta-val" colspan="3">{{ auth()->user()->name ?? 'Administrator / Petugas Kemahasiswaan' }}</td>
            <td class="meta-label">Metode Normalisasi:</td>
            <td class="meta-val" colspan="{{ max(1, $totalCols - 5) }}">Benefit: x_ij / max(x_j) &bull; Cost: min(x_j) / x_ij</td>
        </tr>
        <tr><td colspan="{{ $totalCols }}"></td></tr>

        <!-- Table Data Headers -->
        <thead>
            <tr>
                <th rowspan="2" class="th-main" style="width: 50px;">Peringkat</th>
                <th rowspan="2" class="th-main" style="width: 110px;">Nomor Tiket</th>
                <th rowspan="2" class="th-main" style="width: 280px;">Judul Laporan</th>
                <th rowspan="2" class="th-main" style="width: 90px;">Jenis</th>
                <th rowspan="2" class="th-main" style="width: 140px;">Kategori</th>
                <th rowspan="2" class="th-main" style="width: 90px;">Status</th>
                <th rowspan="2" class="th-main" style="width: 140px;">Pelapor</th>
                <th colspan="{{ count($criteria) }}" class="th-crit">Skor Asli Alternatif (X_ij)</th>
                <th colspan="{{ count($criteria) }}" class="th-norm">Nilai Normalisasi (R_ij)</th>
                <th rowspan="2" class="th-main" style="width: 110px;">Nilai Preferensi (V)</th>
                <th rowspan="2" class="th-main" style="width: 140px;">Tingkat Prioritas</th>
            </tr>
            <tr>
                @foreach ($criteria as $criterion)
                    <th class="th-crit" style="width: 75px;">
                        {{ $criterion->code }}<br>
                        <span style="font-size: 7.5pt; font-weight: normal;">(w={{ $criterion->weight }})</span>
                    </th>
                @endforeach
                @foreach ($criteria as $criterion)
                    <th class="th-norm" style="width: 75px;">
                        R_{{ $criterion->code }}<br>
                        <span style="font-size: 7.5pt; font-weight: normal;">({{ $criterion->type }})</span>
                    </th>
                @endforeach
            </tr>
        </thead>
        <tbody>
            @forelse ($rankings as $item)
                <tr>
                    <td class="td-center" style="font-weight: bold;">{{ $item['rank'] }}</td>
                    <td class="td-num" style="color: #1e40af; font-weight: bold;">{{ $item['tracking_number'] }}</td>
                    <td class="td-regular">{{ $item['title'] }}</td>
                    <td class="td-center" style="text-transform: capitalize;">{{ $item['type'] }}</td>
                    <td class="td-regular">{{ $item['category'] }}</td>
                    <td class="td-center" style="text-transform: capitalize;">{{ $item['status'] }}</td>
                    <td class="td-regular">{{ $item['reporter_name'] ?? 'Dirahasiakan (Anonim)' }}</td>
                    
                    @foreach ($criteria as $criterion)
                        <td class="td-num" style="mso-number-format: '0\.00';">
                            {{ $item['raw_scores'][$criterion->id] ?? 0 }}
                        </td>
                    @endforeach

                    @foreach ($criteria as $criterion)
                        <td class="td-num" style="mso-number-format: '0\.0000'; font-weight: bold; color: #0369a1;">
                            {{ $item['normalized_scores'][$criterion->id] ?? 0 }}
                        </td>
                    @endforeach

                    <td class="td-score">{{ $item['preference_score'] }}</td>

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
                    <td class="{{ $badgeClass }}">{{ $item['priority_level'] }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="{{ $totalCols }}" class="td-center" style="padding: 15px; color: #64748b;">
                        Belum ada data evaluasi laporan yang memenuhi kriteria filter.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
