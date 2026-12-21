import React from "react";
import Complain from "../page/Complain"
import Library from "../page/Library"
import Quiz from "../components/quiz"
// import useNavigation from "../hooks/navigation";

export default function Main() {

    const { directory, navigateTo } = useNavigation();

  return (
<div className="w-full h-auto flex justify-center m-0 px-10 flex-col">
  <main>
    {(directory === "/" || directory === "/Home") &&  <Main />}
    {directory === "/Library" && <Library />}
    {directory === "/Complain" && <Complain />}
  </main>

  <div className="relative w-7xl h-64 mt-20 flex justify-center">
    <div className="bg-[linear-gradient(135deg,transparent_0%,var(--bg-color)_50%,transparent_100%)] w-full h-full rounded-4xl absolute inset-0" />
    <span className="text-9xl text-white subpixel-antialiased font-roboto font-bold absolute mt-10 z-10"
    >いらっしゃい！
    </span>
  </div>

  <div className="w-full py-4 bg-bg-color/60 h-500 mt-15 rounded-4xl font-medium flex flex-col">
    <nav className="grid-cols-2 grid gap-10 mx-56 ">

      <button 
      // onClick={() => navigateTo("/Library")}
      className="w-auto px-7 pb-3 pt-2 text-3xl border border-white rounded-2xl align-middle focus:outline-none focus:ring-1 focus:ring-white cursor-pointer"
      >Library
      </button>

      <button
      // onClick={() => navigateTo("/Complain")} 
      className="w-auto px-7 pb-3 pt-2 text-3xl border rounded-2xl align-middle focus:outline-0 focus:ring-1 focus:ring-white"
      >Complain
      </button>
    </nav>

    <div className="font-normal text-2xl px-24 pt-4">
      <p>First learn Katakana, Hiragana then move onto simple sentences and kanjis ya dawg.</p>
    </div>
    
    <Quiz className="mt-16 px-4 pt-3 pb-4 self-center" />

    <iframe src="https://discord.com/widget?id=1497904896975044700&theme=dark" width="350" height="500" allowtransparency="true" frameborder="0" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts">
    </iframe>
  </div>
  
</div>

  );
}