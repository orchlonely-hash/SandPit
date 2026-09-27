import { Outlet } from "react-router";
import { useState, useEffect } from "react";
import Header from "./Header";
import React from "react";

export default function Layout() {
  return (
    <div className="h-screen max-w-screen bg-[url('/OsuGirl.png')] bg-center bg-cover overflow-x-hidden">
      <div className="bg-black/30 top-0 pt-12 min-h-screen flex justify-center">
        <div className="relative">
          
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

// export default function IconLayout2({
//     children
// }) {
//     return (
//         <main>
//             <Header />
//             {children}
//         </main>
//     )
// }
