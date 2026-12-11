export type StatColor = 'blue' | 'amber' | 'emerald'

export interface StatCardPorps {
    title: string;
    value: number;
    color: StatColor;
}

const colorStyles: Record<StatColor, string> = {
    blue: 'border-l-4 border-l-sky-600 text-sky-700',
    amber: 'border-l-4 border-l-amber-500 text-amber-700',
    emerald: 'border-l-4 border-l-emerald-600 text-emerald-700',
};

export default function StatCard({ title, value, color }: StatCardPorps) {
    
    return(
        <div className={`rounded-xl border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md ${colorStyles[color]}`}>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
);
}