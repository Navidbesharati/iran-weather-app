export default function SearchBox({
    query,
    setQuery,
    suggestions,
    onSelectCity
}) {
    return (
        <div className="relative">
            <label htmlFor="city-search" className="mb-2 block text-sm text-slate-300">
                نام شهر را وارد کنید
            </label>

            <input
                id="city-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="مثلا تهران"
                className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-sky-500"
            />

            {query.trim() && suggestions.length > 0 && (
                <ul className="absolute z-10 mt-2 max-h-64 w-full overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-xl">
                    {suggestions.map((city) => (
                        <li key={city.name}>
                            <button
                                type="button"
                                onClick={() => onSelectCity(city)}
                                className="w-full px-4 py-3 text-right text-white transition hover:bg-slate-800"
                            >
                                {city.name}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
