import { useNavigate } from 'react-router-dom';

const PlanCard = ({ id, name, createdAt, handleDelete }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/plans/${id}/workouts`)}
      className="bg-gray-900/40 border border-white/5 rounded-2xl p-6 backdrop-blur-sm hover:bg-gray-800/60 hover:border-cyan-500/20 transition-all duration-300 shadow-sm relative overflow-hidden group mb-4 cursor-pointer"
    >
      {/* Subtle Cyan Tint on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-transparent transition-all duration-500"></div>

      <div className="flex justify-between items-center relative z-10">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight mb-1">{name}</h3>
          <p className="text-gray-400 text-sm">
            Created: {new Date(createdAt).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
          </p>
        </div>

        {/* Delete Button - Using stopPropagation to prevent triggering potential card click */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDelete(id);
          }}
          className="p-3 bg-gray-800/50 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
          aria-label="Delete plan"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PlanCard;
