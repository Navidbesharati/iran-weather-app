import { useEffect, useMemo, useState } from 'react'
import './App.css'
import useDebounce from './hooks/useDebounce';
import cities from './data/cities';
import SearchBox from './components/SearchBox';
import RecentCities from './components/RecentCities';


const RECENT_STORAGE_KEY = "iran-weather-recent"


export default function App() {
  const [query, setQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [recentCities, setRecentCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    const saved = localStorage.getItem(RECENT_STORAGE_KEY);
    if (saved) {
      setRecentCities(JSON.parse(saved));
    }
  }, []);

  const suggestions = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    return cities
      .filter((city) => city.name.includes(debouncedQuery.trim()))
      .slice(0, 6);
  }, [debouncedQuery]);

  const saveRecentCity = (city) => {
    const updated = [
      city,
      ...recentCities.filter((item) => item.name !== city.name),
    ].slice(0, 5);

    setRecentCities(updated);
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(updated));
  };


  const fetchWeather = async (city) => {
    setSelectedCity(city);
    setLoading(true);
    setError("");
    setWeather(null);



    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`
      );

      if (!response.ok) {
        throw new Error("دریافت اطلاعات آب‌وهوا با خطا مواجه شد.")
      }

      const data = await response.json();
      setWeather(data.current_weather);
      saveRecentCity(city);
      setQuery(city.name)
    } catch (err) {
      setError(err.message || "مشکلی پیش آمده است")
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCity = (city) => {
    fetchWeather(city);
  };



  return (
    <div className='min-h-screen bg-slate-950 text-white'>
      <main className='mx-auto max-w-3xl px-4 py-10 sm:px-6'>
        <header className='mb-8 text-center'>
          <h1 className='text-3xl font-extrabold sm:text-5xl'>
            آب‌وهوای شهرهای ایران
          </h1>
          <p className='mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base'>
            اپ کوچک جهت نمایش وضعیت آب‌وهوا با جستجوی شهر،
            هندل خطا و ذخیره جستجوهای اخیر.
          </p>
        </header>
        <section className='rounded-3xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6'>
          <SearchBox
            query={query}
            setQuery={setQuery}
            suggestions={suggestions}
            onSelectCity={handleSelectCity}
          />


          <RecentCities items={recentCities} onSelectCity={handleSelectCity} />
        </section>

        <section className='mt-8'>
          {loading && (
            <div className='rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center text-slate-300'>
              در حال دریافت اطلاعات...
            </div>
          )}

          {!loading && error && (
            <div className='rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-300'>
              {error}
            </div>
          )}

          {!loading && !error && !weather && (
            <div className='rounded-3xl border border-dashed border-slate-700 p-8 text-center text-slate-400'>
              برای شروع، یک شهر را جستجو و انتخاب کن.
            </div>
          )}
        </section>
      </main>
    </div>
  );
}


