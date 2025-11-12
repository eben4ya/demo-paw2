"use client";
import { useState } from "react";
import Link from "next/link";

export default function WeatherPage() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      setData(null);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);

      if (!res.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const result = await res.json();

      setData(result);
    } catch {
      setError("Failed to fetch weather data.");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="text"
            placeholder="Input City..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          {error && <p className="text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
          >
            {loading ? "Loading..." : "Get Weather"}
          </button>
        </form>

        {data && (
          <div className="mt-6 p-4 border rounded bg-white">
            <h3 className="text-lg font-semibold">{data.name}</h3>
            <p>
              {data.weather[0].description} ,{data.main.temp} C
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
