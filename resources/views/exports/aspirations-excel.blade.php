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
    </style>
</head>
<body>
    @php
        $totalCols = 11;
    @endphp
    <table border="0" cellpadding="0" cellspacing="0">
        <!-- Header Kop -->
        <tr>
            <td colspan="{{ $totalCols }}" class="title-kop">SISTEM INFORMASI PENGELOLAAN ASPIRASI MAHASISWA</td>
        </tr>
        <tr>
            <td colspan="{{ $totalCols }}" class="subtitle-kop">{{ $subtitle ?? 'Rekapitulasi Data Aspirasi & Pengaduan Masuk' }}</td>
        </tr>
        <tr><td colspan="{{ $totalCols }}"></td></tr>

        <!-- Metadata Tabel -->
        <tr>
            <td class="meta-label">Tanggal Unduh:</td>
            <td class="meta-val" colspan="3">{{ now()->translatedFormat('d F Y, H:i') }} WIB</td>
            <td class="meta-label">Total Data:</td>
            <td class="meta-val" colspan="2">{{ count($aspirations) }} Laporan</td>
            <td class="meta-label">Dicetak Oleh:</td>
            <td class="meta-val" colspan="3">{{ auth()->user()->name ?? 'Administrator / Petugas' }}</td>
        </tr>
        <tr><td colspan="{{ $totalCols }}"></td></tr>

        <!-- Table Data Headers -->
        <thead>
            <tr>
                <th class="th-main" style="width: 45px;">No</th>
                <th class="th-main" style="width: 120px;">Nomor Tiket</th>
                <th class="th-main" style="width: 280px;">Judul Laporan</th>
                <th class="th-main" style="width: 90px;">Jenis</th>
                <th class="th-main" style="width: 140px;">Kategori</th>
                <th class="th-main" style="width: 95px;">Status</th>
                <th class="th-main" style="width: 75px;">Anonim</th>
                <th class="th-main" style="width: 150px;">Nama Pelapor</th>
                <th class="th-main" style="width: 110px;">NIM</th>
                <th class="th-main" style="width: 150px;">Program Studi</th>
                <th class="th-main" style="width: 130px;">Tanggal Masuk</th>
                <th class="th-main" style="width: 130px;">Tanggal Selesai</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($aspirations as $index => $item)
                <tr>
                    <td class="td-center font-bold">{{ $index + 1 }}</td>
                    <td class="td-num" style="color: #1e40af; font-weight: bold;">{{ $item->tracking_number }}</td>
                    <td class="td-regular">{{ $item->title }}</td>
                    <td class="td-center" style="text-transform: capitalize;">{{ $item->type instanceof \BackedEnum ? $item->type->value : $item->type }}</td>
                    <td class="td-regular">{{ $item->category }}</td>
                    <td class="td-center" style="text-transform: capitalize; font-weight: bold;">{{ $item->status instanceof \BackedEnum ? $item->status->value : $item->status }}</td>
                    <td class="td-center">{{ $item->is_anonymous ? 'Ya' : 'Tidak' }}</td>
                    <td class="td-regular">{{ $item->is_anonymous ? 'Dirahasiakan (Anonim)' : ($item->student?->name ?? '-') }}</td>
                    <td class="td-num">{{ $item->is_anonymous ? '-' : ($item->student?->student_number ?? '-') }}</td>
                    <td class="td-regular">{{ $item->is_anonymous ? '-' : ($item->student?->program ?? '-') }}</td>
                    <td class="td-center">{{ $item->created_at?->format('d/m/Y H:i') ?? '-' }}</td>
                    <td class="td-center">{{ $item->resolved_at?->format('d/m/Y H:i') ?? '-' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="{{ $totalCols + 1 }}" class="td-center" style="padding: 15px; color: #64748b;">
                        Belum ada data laporan yang memenuhi filter.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
