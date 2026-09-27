import React from "react";
import { useState } from "react";
import Vocablury from "../components/Vocablury";
import Quiz from "../components/quiz"

export default function Main() {
  return (
<div className="w-full h-auto flex justify-center m-0 px-10 flex-col">

  <div className="relative w-7xl h-64 mt-20 flex justify-center">
    <div className="bg-[linear-gradient(135deg,transparent_0%,var(--bg-color)_50%,transparent_100%)] w-full h-full rounded-4xl absolute inset-0" />
    <span className="text-9xl text-white subpixel-antialiased font-roboto font-bold absolute mt-10 z-10"
    >いらっしゃい！
    </span>
  </div>

  <div className="w-full py-4 bg-bg-color/60 h-500 mt-15 rounded-4xl font-medium flex flex-col">
    <div className="grid-cols-2 grid gap-10 mx-56 ">

      <button 
      onClick={() => navigate("/Library")}
      className="w-auto px-7 pb-3 pt-2 text-3xl border border-white rounded-2xl align-middle focus:outline-none focus:ring-1 focus:ring-white cursor-pointer"
      >Library
      </button>

      <button
      onClick={() => navigate("/")} 
      on className="w-audo px-7 pb-3 pt-2 text-3xl border rounded-2xl align-middle focus:outline-0 focus:ring-1 focus:ring-white"
      >Other
      </button>
    </div>

    <div className="font-normal text-2xl px-24 pt-4">
      <p>First learn Katakana, Hiragana then move onto simple sentences and kanjis ya dawg.</p>
    </div>
    
    <Quiz className="mt-16 px-4 pt-3 pb-4 self-center" />

  </div>
</div>

  );
}