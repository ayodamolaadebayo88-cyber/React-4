import { useState } from "react";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import Rating from "./components/Rating";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen flex items-center justify-center p-6 transition-colors duration-500 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950">
        {/* Dark mode toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="fixed top-5 right-5 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-lg px-4 py-2 text-sm font-semibold hover:scale-105 transition-transform"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* Card */}
        <div className="group relative max-w-sm bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
          {/* Image + NEW badge */}
          <div className="relative overflow-hidden">
            <Image />
            <span className="absolute top-4 left-4 bg-pink-500 text-white text-xs font-extrabold tracking-wider px-3 py-1 rounded-full shadow-md">
              NEW
            </span>
          </div>

          {/* Content */}
          <div className="p-6 space-y-3">
            <Name />
            <Rating score={4.5} reviews={128} />
            <Description />
            <div className="flex items-center justify-between pt-2">
              <Price />
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2 rounded-full transition-colors active:scale-95">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
