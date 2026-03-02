import React, { useEffect, useState } from "react";
import windSpeedLogo from "../assets/air-quality_11924972.png";
import humitityLogo from "../assets/pollution_1281092.png";
import weatherLogo from "../assets/abid-shah-uaMyrObEu8o-unsplash.jpg";

const Whether = () => {
  const [weatherData, setWeatherData] = useState("");
  const [weatherLocation, setWeatherLocation] = useState("chennai");
  const [isLoading, setIsLoading] = useState(false);
  const apikey = import.meta.env.VITE_API_KEY;

  function getLocation() {
    setIsLoading(true);
  }
  try {
    var fetchWhether = async (location) => {
      const url = `http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${location}&aqi=no`;
      const response = await fetch(url);
      const data = await response.json();
      setWeatherData(data);
      setIsLoading(false);
    };
  } catch (error) {
    alert(error.message);
  }

  useEffect(() => {
    fetchWhether(weatherLocation);
  }, [isLoading]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-6 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <div className="bg-white bg-opacity-95 backdrop-blur-xl p-3 md:p-5 lg:p-6 rounded-3xl shadow-2xl w-full max-w-xl">
        <h1 className="text-2xl md:text-4xl font-bold text-center mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Weather App
        </h1>
        <p className="text-center text-gray-500 text-sm md:text-base mb-2">
          Get accurate weather information
        </p>

        <div className="flex gap-2 md:gap-3 items-center justify-center mb-4">
          <input
            placeholder="Enter a city name..."
            className="flex-1 bg-gray-50 border-2 border-gray-200 hover:border-blue-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 px-4 md:px-6 py-3 md:py-2 rounded-xl outline-none text-sm md:text-base transition-all duration-300"
            type="text"
            onChange={(e) => setWeatherLocation(e.target.value)}
            value={weatherLocation}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getLocation();
              }
            }}
          />
          <button
            onClick={() => {
              getLocation();
            }}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-3 md:py-2 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
              className="cursor-pointer"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19.25 19.25L15.5 15.5M4.75 11C4.75 7.54822 7.54822 4.75 11 4.75C14.4518 4.75 17.25 7.54822 17.25 11C17.25 14.4518 14.4518 17.25 11 17.25C7.54822 17.25 4.75 14.4518 4.75 11Z"
              ></path>
            </svg>
          </button>
        </div>

        {isLoading && weatherLocation !== "" ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin">
              <svg
                className="w-12 h-12 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            </div>
            <p className="text-lg font-semibold text-gray-600 ml-4">
              Loading weather data...
            </p>
          </div>
        ) : (
          <>
            <div className="text-center mb-3">
              <p className="text-sm md:text-base text-gray-500 mb-2">
                Current Location
              </p>
              <h2 className="text-xl md:text-3xl font-bold text-gray-800">
                {weatherData?.location?.name ?? "City not Found"}
              </h2>
              <p className="text-sm md:text-base text-gray-600 mt-1">
                {weatherData?.location?.country ?? "Not Found"}
              </p>
            </div>

            <div className="max-h-55 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-4 md:p-5 mb-2 text-center">
              <div className="flex justify-center mb-2">
                <img
                  className="w-16 h-16 md:w-20 md:h-16 drop-shadow-lg"
                  src={weatherData?.current?.condition?.icon || weatherLogo}
                  alt="weather condition"
                />
              </div>
              <p className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text mb-2">
                {weatherData?.current?.temp_c ?? ""}°C
              </p>
              <p className="text-base md:text-lg font-semibold text-gray-700">
                {weatherData?.current?.condition?.text ?? ""}
              </p>
              <p className="text-sm md:text-base text-gray-600 mt-2">
                Feels like {weatherData?.current?.feelslike_c ?? "N/A"}°C
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-3 md:p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="bg-blue-500 rounded-xl p-3 ">
                    <img
                      className="w-8 h-8 md:w-10 md:h-10"
                      src={windSpeedLogo}
                      alt="wind speed"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs md:text-sm font-medium text-gray-600 uppercase tracking-wide">
                      Wind Speed
                    </p>
                    <p className="text-lg md:text-2xl font-bold text-blue-600">
                      {weatherData?.current?.wind_kph ?? "N/A"} km/h
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-3 md:p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="bg-purple-500 rounded-xl p-3 md:p-4">
                    <img
                      className="w-8 h-8 md:w-10 md:h-10"
                      src={humitityLogo}
                      alt="humidity"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs md:text-sm font-medium text-gray-600 uppercase tracking-wide">
                      Humidity
                    </p>
                    <p className="text-lg md:text-2xl font-bold text-purple-600">
                      {weatherData?.current?.humidity || "N/A"}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Whether;
