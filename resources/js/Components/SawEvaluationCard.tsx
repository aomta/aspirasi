import { SawCriterionItem, SawEvaluationItem } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

interface SawEvaluationCardProps {
    aspirationId: number;
    criteria?: SawCriterionItem[];
    existingEvaluations?: SawEvaluationItem[];
    role: 'Admin' | 'Kemahasiswaan';
}

export default function SawEvaluationCard({
    aspirationId,
    criteria = [],
    existingEvaluations = [],
    role,
}: SawEvaluationCardProps) {
    const { flash } = usePage().props as any;

    // Map existing evaluations by criterion_id
    const initialScores: Record<number, number> = {};
    existingEvaluations.forEach((evalItem) => {
        initialScores[evalItem.criterion_id] = evalItem.score;
    });

    const [scores, setScores] = useState<Record<number, number>>(initialScores);
    const [notes, setNotes] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    if (criteria.length === 0) {
        return null;
    }

    const evaluatedCount = Object.keys(scores).filter((k) => (scores[Number(k)] ?? 0) > 0).length;
    const isComplete = evaluatedCount === criteria.length;

    const handleScoreChange = (criterionId: number, value: number) => {
        setScores((prev) => ({
            ...prev,
            [criterionId]: value,
        }));
    };

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        setIsSaving(true);
        setSaveSuccess(false);

        const routeName = role === 'Admin' ? 'admin.saw.evaluate' : 'kemahasiswaan.saw.evaluate';

        router.post(
            route(routeName, aspirationId),
            {
                scores,
                notes: notes || undefined,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setIsSaving(false);
                    setSaveSuccess(true);
                    setTimeout(() => setSaveSuccess(false), 4000);
                },
                onError: () => {
                    setIsSaving(false);
                },
            },
        );
    };

    return (
        <div className="rounded-2xl border border-blue-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-sm sm:p-7 dark:border-blue-900/60 dark:bg-slate-900/90">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-100 pb-4 dark:border-blue-950">
                <div>
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                        <span>Decision Support System (DSS)</span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                        Penilaian Kriteria SAW
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Beri bobot penilaian pada kriteria untuk mengkalkulasi prioritas penanganan otomatis.
                    </p>
                </div>
                <div>
                    <span className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold ${
                        isComplete
                            ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300'
                    }`}>
                        {isComplete ? (
                            <>
                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                </svg>
                                Penilaian Lengkap
                            </>
                        ) : (
                            `${evaluatedCount} / ${criteria.length} Kriteria Dinilai`
                        )}
                    </span>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="space-y-3">
                    {criteria.map((c) => {
                        const currentScore = scores[c.id] || 0;
                        const min = c.scale_min || 1;
                        const max = c.scale_max || 5;
                        const options = [];
                        for (let val = min; val <= max; val++) {
                            options.push(val);
                        }

                        return (
                            <div
                                key={c.id}
                                className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700"
                            >
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                                                {c.code}
                                            </span>
                                            <span className="font-semibold text-slate-900 dark:text-white">
                                                {c.name}
                                            </span>
                                            <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                                c.type === 'benefit'
                                                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                                                    : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                                            }`}>
                                                {c.type}
                                            </span>
                                            <span className="text-[10px] text-slate-400">
                                                w={c.weight}
                                            </span>
                                        </div>
                                        {c.description && (
                                            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                                                {c.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Pilihan Skor Skala 1 - 5 */}
                                    <div className="flex items-center gap-1.5">
                                        {options.map((val) => (
                                            <button
                                                key={val}
                                                type="button"
                                                onClick={() => handleScoreChange(c.id, val)}
                                                className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold transition ${
                                                    currentScore === val
                                                        ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/30'
                                                        : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                                }`}
                                            >
                                                {val}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div>
                        {saveSuccess && (
                            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                </svg>
                                Penilaian kriteria SAW berhasil disimpan!
                            </span>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={isSaving}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                    >
                        {isSaving ? 'Menyimpan...' : 'Simpan Penilaian SAW'}
                    </button>
                </div>
            </form>
        </div>
    );
}
