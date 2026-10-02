import React from "react";
import Vocablury from "./Vocablury"
import { useState } from "react";

export default function Quiz({className = ""}) {

    const [selectedOption, setSelectedOption] = useState("katakana");
    const [isOpen, setIsOpen] = useState(false);

    return(
        <div className={`border rounded-3xl gap-4 w-fit ${className}`}>
            <p className="text-2xl mb-3 w-fit ">You wanna go?</p>
            <div className="inline-grid w-fit grid-cols-2 gap-4">
                <select name="quizOptions" 
                id="quizOptions" 
                className="bg-transparent w-audo px-7 pb-3 pt-2 text-xl border rounded-xl align-middle text-white focus:outline-none focus:ring-1 focus:ring-white">
                <option value="katakana" className="text-black">katakana</option>
                <option value="hiragana" className="text-black">hiragana</option>
                <option value="kanji" className="text-black">kanji</option>
                </select>
                <button onClick={() => setIsOpen(true)} className="w-auto px-7 pb-3 pt-2 text-xl border rounded-xl align-middle focus:outline-0 focus:ring-1 focus:ring-white"
                >play</button>
                <div></div>
                <div></div>
            </div>
            <main>
                {isOpen && <QuizStart />}
            </main>
        </div>
);
}