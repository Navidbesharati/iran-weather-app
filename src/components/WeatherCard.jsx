const weatherCodeMap = {
    0: "آسمان صاف",
    1: "عمدتا صاف",
    2: "کمی ابری",
    3: "ابری",
    45: "مه",
    48: "مه یخی",
    51: "بارش ریز",
    53: "بارش ملایم",
    55: "بارش شدید",
    61: "باران خفیف",
    63: "باران",
    65: "باران شدید",
    71: "برف خفیف",
    73: "برف",
    75: "برف شدید",
    80: "رگبار خفیف",
    81: "رگبار",
    82: "رگبار شدید",
    95: "رعد و برق",
};

export default function WeatherCard({ city, weather }) {
    if (!city || !weather) return null;


    const label = weatherCodeMap[weather.weathercode] || "وضعیت نامشخص";

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">{city.name}</h2>
                    <p className="mt-1 text-sm text-slate-400">وضعیت فعلی آب‌وهوا</p>
                </div>
                <div className="rounded-2xl bg-sky-500/10 px-4 py-2 text-sky-300">
                    {label}
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-800 p-4">
                    <p className="text-sm text-slate-400">دما</p>
                    <p className="mt-2 text-3xl font-bold text-white">
                        {weather.temperature}°C
                    </p>
                </div>
                <div className="rounded-2xl bg-slate-800 p-4">
                    <p className="text-sm text-slate-400">سرعت باد</p>
                    <p className="mt-2 text-3xl font-bold text-white">
                        {weather.windspeed} km/h
                    </p>
                </div>
                <div className="rounded-2xl bg-slate-800 p-4">
                    <p className="text-sm text-slate-400">زمان ثبت</p>
                    <p className="mt-2 text-lg font-bold text-white">{weather.time}</p>
                </div>
            </div>
        </div>
    );
}