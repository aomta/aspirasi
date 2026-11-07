export type Role = 'mahasiswa' | 'kemahasiswaan' | 'admin';

export type AspirationStatus = 'menunggu' | 'diproses' | 'ditindaklanjuti' | 'selesai' | 'ditolak';

export type AspirationType = 'aspirasi' | 'pengaduan';

export interface User {
    id: number;
    name: string;
    email: string;
    role: Role;
    is_active?: boolean;
    student_number?: string | null;
    employee_number?: string | null;
    program?: string | null;
    phone?: string | null;
    email_verified_at?: string | null;
    created_at?: string;
}

export interface FollowUpItem {
    id?: number;
    status: AspirationStatus;
    response: string;
    action?: string | null;
    staff_name?: string | null;
    created_at?: string;
    has_evidence?: boolean;
}

export interface AspirationItem {
    id: number;
    tracking_number: string;
    type: AspirationType;
    title: string;
    category: string;
    subcategory?: string | null;
    body: string;
    is_anonymous: boolean;
    status: AspirationStatus;
    priority?: number | null;
    created_at: string;
    resolved_at?: string | null;
    rejection_reason?: string | null;
    resolution_note?: string | null;
    has_attachment?: boolean;
    reporter_name?: string | null;
    reporter?: {
        name?: string | null;
        student_number?: string | null;
        program?: string | null;
    } | null;
    student?: {
        id: number;
        name: string;
        email: string;
        student_number?: string | null;
        program?: string | null;
    } | null;
    follow_ups?: FollowUpItem[];
    follow_ups_count?: number;
    saw_evaluations?: SawEvaluationItem[];
}

export interface SawCriterionItem {
    id: number;
    code: string;
    name: string;
    type: 'benefit' | 'cost';
    weight: number;
    description?: string | null;
    scale_min: number;
    scale_max: number;
    created_at?: string;
    updated_at?: string;
}

export interface SawEvaluationItem {
    id?: number;
    aspiration_id?: number;
    criterion_id: number;
    score: number;
    notes?: string | null;
    criterion?: SawCriterionItem;
}

export interface SawRankingItem {
    rank: number;
    aspiration_id: number;
    tracking_number: string;
    title: string;
    type: string;
    category: string;
    status: string;
    is_anonymous: boolean;
    reporter_name?: string | null;
    created_at: string;
    raw_scores: Record<number, number>;
    normalized_scores: Record<number, number>;
    preference_score: number;
    priority_level: string;
    priority_badge: string;
    is_fully_evaluated: boolean;
    total_criteria_count: number;
    evaluated_criteria_count: number;
}

export interface SawData {
    criteria: SawCriterionItem[];
    total_weight: number;
    is_valid_weights: boolean;
    rankings: SawRankingItem[];
    total_aspirations: number;
    evaluated_count: number;
    unevaluated_count: number;
    extremes?: Record<number, { type: string; value: number }>;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface PaginatedData<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    flash?: {
        success?: string | null;
        error?: string | null;
        tracking_number?: string | null;
    };
};
