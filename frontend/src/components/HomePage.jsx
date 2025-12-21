import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <main className="min-h-screen overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-start md:items-center justify-center px-4 pt-32 md:pt-0">
      <div className="w-full max-w-5xl overflow-hidden">
        <section className="bg-gray-800/60 backdrop-blur rounded-2xl p-10 border border-gray-700 shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-100 to-gray-500 mb-3 drop-shadow-lg">
                LIFT<span className="text-cyan-400 inline-block drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]">n</span>LOG
              </h1>
              <p className="text-gray-300 mb-6 text-lg ">Track your lifts,Track your weight, plan workouts, and monitor progress with a simple, focused logging experience.</p>

              {/* CTAs removed per request (dark-only, streamlined home) */}
            </div>

            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Link to="/weight" className="group relative p-6 bg-gray-900 rounded-xl border border-cyan-500/20 shadow-[0_0_20px_-5px_rgba(6,182,212,0.1)] hover:shadow-[0_0_25px_-5px_rgba(6,182,212,0.3)] hover:border-cyan-400/50 hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent opacity-100 transition-opacity"></div>
                  <div className="absolute top-0 right-0 -mt-2 -mr-2 w-20 h-20 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div className="p-2 bg-cyan-950/30 w-fit rounded-lg mb-4 border border-cyan-500/20 group-hover:border-cyan-400/40 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400 group-hover:text-cyan-300 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-100 group-hover:text-cyan-300 tracking-wide transition-colors">Log Weight</h3>
                      <p className="text-gray-400 text-sm mt-1 font-medium group-hover:text-cyan-100/70">Track your body stats</p>
                    </div>
                  </div>
                </Link>

                <Link to="/plans" className="group relative p-6 bg-gray-900 rounded-xl border border-fuchsia-500/20 shadow-[0_0_20px_-5px_rgba(232,121,249,0.1)] hover:shadow-[0_0_25px_-5px_rgba(232,121,249,0.3)] hover:border-fuchsia-400/50 hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-transparent opacity-100 transition-opacity"></div>
                  <div className="absolute top-0 right-0 -mt-2 -mr-2 w-20 h-20 bg-fuchsia-500/10 rounded-full blur-2xl group-hover:bg-fuchsia-500/20 transition-all"></div>
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div className="mb-4 text-fuchsia-500 group-hover:text-fuchsia-400 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-100 group-hover:text-fuchsia-300 tracking-wide transition-colors">Workout Plans</h3>
                      <p className="text-gray-400 text-sm mt-1 font-medium group-hover:text-fuchsia-100/70">Manage your routines</p>
                    </div>
                  </div>
                </Link>

              </div>
            </div>
          </div>
        </section>

        {/* Removed bottom three feature sections per request */}
      </div>
    </main>
  );
};

export default HomePage;