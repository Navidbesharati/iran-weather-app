export default function RecentCities({ items, onSelectCity }) {
    if (!items.length) return null;


    return (
        <div className="mt-6">
            <h3 className="mb-3 text-sm text-slate-400">جستجوهای اخیر</h3>
            <div className="flex flex-wrap gap-2">
                {items.map((city) => (
                    <button
                        key={city.name}
                        onClick={() => onSelectCity(city)}
                        className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-500 hover:text-white"
                    >
                        {city.name}
                    </button>
                ))}
            </div>
        </div>
    );
}