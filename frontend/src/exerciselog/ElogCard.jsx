import React from 'react';

const ElogCard = ({ id, weight, reps, date, handleDelete }) => {
  return (
    <div className="flex items-center gap-3 w-full mb-3 group">

      {/* Main Info Pill */}
      <div className="flex-1 flex items-center bg-gray-900/40 border border-white/5 rounded-2xl px-6 py-4 backdrop-blur-sm hover:bg-gray-800/60 hover:border-cyan-500/20 transition-all duration-300 shadow-sm relative overflow-hidden">
        {/* Subtle Cyan Tint on Hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-transparent transition-all duration-500"></div>

        {/* Weight Section */}
        <div className="flex items-center gap-2 flex-1">
          <span className="text-2xl font-bold text-white tracking-tight">{weight}</span>
          <span className="text-sm font-medium text-cyan-400 mt-1">kg</span>
        </div>

        {/* Reps Section */}
        <div className="flex items-center gap-2 flex-1 justify-center">
          <span className="text-2xl font-bold text-white tracking-tight">{reps}</span>
          <span className="text-sm font-medium text-purple-400 mt-1">reps</span>
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-gray-700/50 mx-6"></div>

        {/* Date Section */}
        <div className="flex-1 text-right">
          <span className="text-gray-300 font-medium tracking-wide">
            {new Date(date).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric'
            }).split('/').join('-')}
          </span>
        </div>
      </div>

      {/* Delete Button (Separate Pill) */}
      <button
        onClick={() => handleDelete(id)}
        className="h-full aspect-square flex items-center justify-center bg-gray-900/40 border border-white/5 rounded-2xl hover:bg-red-900/20 hover:border-red-500/30 hover:shadow-[0_0_15px_-5px_rgba(239,68,68,0.4)] transition-all duration-300 group/delete p-4"
        aria-label="Delete entry"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 group-hover/delete:text-red-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>

    </div>
  );
};

export default ElogCard;
