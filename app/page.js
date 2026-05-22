"use client";

import { useState } from "react";
import {
  CreditCard,
  Gavel,
  FileText,
  CheckSquare,
  User,
  Sun,
  Moon,
} from "lucide-react";
import FloatingCard from "@/components/FloatingCard";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={`min-h-screen overflow-hidden transition-all duration-500 ${
        darkMode ? "bg-[#0b1220] text-white" : "bg-white text-slate-900"
      }`}
    >
      {/* Theme Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full shadow-lg ${
          darkMode
            ? "bg-slate-800 text-white"
            : "bg-slate-200 text-slate-900"
        }`}
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <section className="relative max-w-7xl mx-auto px-6 py-16 animate-fadeIn">
        {/* Background blur */}
        <div
          className={`absolute top-20 left-20 w-72 h-72 rounded-full blur-3xl ${
            darkMode ? "bg-blue-500/20" : "bg-blue-200"
          }`}
        ></div>

        <div
          className={`absolute bottom-20 right-20 w-72 h-72 rounded-full blur-3xl ${
            darkMode ? "bg-slate-500/20" : "bg-slate-200"
          }`}
        ></div>

        {/* Content */}
        <div className="max-w-3xl mx-auto text-center z-10 relative">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            A single platform to
            <br />
            <span className="text-blue-500">manage</span> every part
            <br />
            of your legal work
          </h1>

          <p
            className={`mt-6 text-lg leading-relaxed ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Track matters, coordinate schedules, manage clients,
            centralize documents, and handle communication —
            all in one system.
          </p>
        </div>

        {/* Floating Buttons */}
        <div className="relative h-[420px] mt-12 hidden md:block">
          
          {/* Billing */}
          <div className="absolute top-16 left-[52%] animate-[float_3s_ease-in-out_infinite] scale-110">
            <FloatingCard
              color="bg-blue-600"
              rotation="rotate-12"
              icon={CreditCard}
              label="Billing"
            />
          </div>

          {/* Matters */}
          <div className="absolute top-28 left-[28%] animate-[float_4s_ease-in-out_infinite] scale-110">
            <FloatingCard
              color="bg-orange-500"
              rotation="-rotate-12"
              icon={Gavel}
              label="Matters"
            />
          </div>

          {/* John Doe */}
          <div className="absolute top-44 left-[40%] animate-[float_4.5s_ease-in-out_infinite] scale-110">
            <div
              className={`px-8 py-5 rounded-full flex items-center gap-3 shadow-xl ${
                darkMode
                  ? "bg-slate-700 text-white"
                  : "bg-blue-100 text-slate-900"
              }`}
            >
              <User size={22} />
              <span className="text-lg">John Doe - Portal</span>
            </div>
          </div>

          {/* Tasks */}
          <div className="absolute top-64 left-[32%] animate-[float_5s_ease-in-out_infinite] scale-110">
            <FloatingCard
              color={darkMode ? "bg-slate-800" : "bg-slate-700"}
              rotation="rotate-3"
              icon={CheckSquare}
              label="Tasks"
            />
          </div>

          {/* Documents */}
          <div className="absolute top-64 right-[22%] animate-[float_3.5s_ease-in-out_infinite] scale-110">
            <FloatingCard
              color={darkMode ? "bg-slate-800" : "bg-slate-700"}
              rotation="-rotate-6"
              icon={FileText}
              label="Documents"
            />
          </div>
        </div>
      </section>
    </div>
  );
}