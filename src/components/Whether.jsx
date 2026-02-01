import React, { useEffect, useState } from "react";
import windSpeedLogo from "../assets/air-quality_11924972.png";
import humitityLogo from "../assets/pollution_1281092.png";
import weatherLogo from "../assets/abid-shah-uaMyrObEu8o-unsplash.jpg";
import apikey from "./ApiKey.js"

const Whether = () => {
  const [weatherData, setWeatherData] = useState("");
  const [weatherLocation, setWeatherLocation] = useState("chennai");
  const [isLoading, setIsLoading] = useState(false);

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
    <div className="h-screen min-w-full grid justify-center items-center bg-[url('D:\whether-app\src\assets\background-image.jpg')] bg-cover bg-center">
      <div className="bg-[rgba(255,255,255,0.2)] backdrop-blur-[2px] p-10 rounded-2xl ">
        <h1 className="text-4xl text-neutral-950 text-center font-extrabold m-1 capitalize mb-4">
          whether app
        </h1>
        <div className="flex gap-1 items-center justify-center">
          <input
            placeholder="Enter the City"
            className="bg-amber-100 border-1 border-blue-800 p-1 rounded-full pl-4 outline-none w-[80%]"
            type="text"
            onChange={(e) => setWeatherLocation(e.target.value)}
            value={weatherLocation}
          />
          <span
            onClick={() => {
              getLocation();
            }}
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
                strokeWidth="1.5"
                d="M19.25 19.25L15.5 15.5M4.75 11C4.75 7.54822 7.54822 4.75 11 4.75C14.4518 4.75 17.25 7.54822 17.25 11C17.25 14.4518 14.4518 17.25 11 17.25C7.54822 17.25 4.75 14.4518 4.75 11Z"
              ></path>
            </svg>
          </span>
        </div>

        {isLoading && weatherLocation !== "" ? (
          <h1 className="text-center text-3xl text-blue-950 font-mono font-extrabold">
            loading please wait
          </h1>
        ) : (
          <>
            <h1 className="text-2xl text-zinc-900 text-center font-extrabold capitalize my-2">
              {weatherData?.location?.name ?? "City not Found"}
            </h1>
            <p className="text-2xl font-bold text-gray-900 text-center m-1 ">
              {weatherData?.current?.temp_c ?? ""}°C
              <span className="text-gray-900 ml-2">
                {weatherData?.current?.condition?.text ?? ""}
              </span>
            </p>
            <p className="text-2xl text-gray-900 mb-2 font-semibold text-center">
              <span className="text-black-500"> Country </span>:
              {weatherData?.location?.country ?? "Not Found"}
            </p>
            
            <img
              className="w-40 h-35 rounded-2xl place-self-center border-2 border-blue-400 duration-500 hover:scale-110"
              src={weatherData?.current?.condition?.icon || weatherLogo}
              alt=""
            />
            <div className=" flex flex-col md:flex-row gap-5 my-5">
              <div className="flex flex-row items-center gap-2">
                <img
                  className="w-20 h-18 rounded-2xl my-3"
                  src={windSpeedLogo}
                  alt=""
                />
                <div>
                  <p className="text-2xl text-gray-900 font-mono">Wind speed</p>
                  <p className="text-2xl text-slate-200 font-semibold">
                    {weatherData?.current?.wind_kph ?? ""} Km/h
                  </p>
                </div>
              </div>
              <div className="flex flex-row items-center gap-2">
                <img
                  className="w-20 h-18 rounded-2xl my-3"
                  src={humitityLogo}
                  alt=""
                />
                <div>
                  <p className="text-2xl text-gray-900 font-mono">Humitity</p>

                  <p className="text-2xl text-slate-200 font-semibold ">
                    {weatherData?.current?.humidity || "Not Found"}
                  </p>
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
