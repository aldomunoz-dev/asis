import React from 'react';
import Icons from '../Icons';

const FilterChips = ({ filters, onRemoveFilter, onClearAll }) => {
    const colors = [
        { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200', icon: 'text-blue-400 hover:text-blue-600' },
        { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200', icon: 'text-green-400 hover:text-green-600' },
        { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200', icon: 'text-purple-400 hover:text-purple-600' },
        { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200', icon: 'text-yellow-400 hover:text-yellow-600' },
        { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-200', icon: 'text-pink-400 hover:text-pink-600' },
        { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-200', icon: 'text-indigo-400 hover:text-indigo-600' },
        { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200', icon: 'text-red-400 hover:text-red-600' },
        { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200', icon: 'text-teal-400 hover:text-teal-600' },
    ];

    const getColorForColumn = (colName) => {
        let hash = 0;
        for (let i = 0; i < colName.length; i++) {
            hash = colName.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % colors.length;
        return colors[index];
    };

    const entries = Object.entries(filters);
    if (entries.length === 0) return null;

    return (
        <div className="flex flex-wrap items-center gap-2 mb-2">
            {entries.map(([key, values]) => {
                const color = getColorForColumn(key);
                const valuesArray = Array.isArray(values) ? values : [values];

                return valuesArray.map((val, idx) => (
                    <span
                        key={`${key}-${val}-${idx}`}
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${color.bg} ${color.text} ${color.border}`}
                    >
                        {idx === 0 && <span className="font-bold mr-1">{key}:</span>}
                        {val}
                        <button
                            onClick={(e) => { e.stopPropagation(); onRemoveFilter(key, val); }}
                            className={`ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full focus:outline-none ${color.icon}`}
                        >
                            <Icons.X size={12} />
                        </button>
                    </span>
                ));
            })}

            <button
                onClick={onClearAll}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800 cursor-pointer transition-colors border border-gray-300"
            >
                Quitar filtros <Icons.X size={12} className="ml-1" />
            </button>
        </div>
    );
};

export default FilterChips;
