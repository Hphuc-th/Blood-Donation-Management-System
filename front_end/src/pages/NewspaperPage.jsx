import React, { useState } from "react";
export default function NewspaperPage() {
  const [category, Setcategory] = useState([
    "Heathcare",
    "Nutrition",
    "Mental Health",
    "Blood Information",
  ]);
  return (
    <div className="flex flex-col w-screen h-screen">
      <div className="h-[990px] w-screen bg-black text-white flex flex-col">
        <header
          className="flex flex-row w-screen h-[64px] top-0 justify-between items-center p-10 "
          style={{ position: "absolute" }}>
          <p className="ml-2"> Newspaper</p>
          <ul className="flex flex-row " style={{ backgroundColor: "#000000" }}>
            <li>
              {category.map((item) => (
                <button
                  style={{ backgroundColor: "#000000" }}
                  key={item}
                  onClick={() => Setcategory(item)}>
                  {item}
                </button>
              ))}
            </li>
          </ul>
          <div className="flex flex-row">
            <button
              style={{
                backgroundColor: "#000000",
                border: "2px solid #FFFFFF",
                borderRadius: "20px",
              }}
              className="flex flex-row p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 mr-2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
              Search
            </button>
          </div>
        </header>
        <div className="flex flex-col  mx-[40px] h-[878px] mt-[112px] gap-[80px] ">
          <div className=" flex flex-row w-full justify-between ">
            <div className="w-2/3">
              <h1
                className="font-extrabold mt-4 w-1/2"
                style={{ fontSize: 64, lineHeight: 1.0, letterSpacing: -0.5 }}>
                Russia’s Youngest-ever Astronauts
                <span className="block">Blast Off to Space Station</span>
              </h1>
              <img className="w-1/2"></img>
            </div>
            <div className="w-1/3"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
