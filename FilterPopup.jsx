import React, { useState, useEffect } from 'react';
import Icons from './Icons';

const FilterPopup = ({ isOpen, onClose, columns, data, onApply, initialFilters }) => {
    const [tempFilters, setTempFilters] = useState(initialFilters || {});
    const [openDropdown, setOpenDropdown] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (isOpen) {
            setTempFilters(initialFilters || {});
            setOpenDropdown(null);
            setSearchTerm('');
        }
    }, [isOpen, initialFilters]);

    if (!isOpen) return null;

    const getCascadedUniqueValues = (col) => {
        const filteredData = data.filter(item => {
            return Object.entries(tempFilters).every(([filterKey, filterValue]) => {
                if (filterKey === col) return true;
                if (!filterValue || (Array.isArray(filterValue) && filterValue.length === 0)) return true;
                if (Array.isArray(filterValue)) {
                    return filterValue.some(val => String(item[filterKey]) === String(val));
                }
                return String(item[filterKey]) === String(filterValue);
            });
        });

        const values = filteredData.map(item => item[col]).filter(val => val !== null && val !== undefined && val !== '');
        return [...new Set(values)].sort();
    };

    const toggleFilterValue = (col, value) => {
        setTempFilters(prev => {
            const currentValues = prev[col] || [];
            const newValues = currentValues.includes(value)
                ? currentValues.filter(v => v !== value)
                : [...currentValues, value];

            const newFilters = { ...prev };
            if (newValues.length === 0) delete newFilters[col];
            else newFilters[col] = newValues;

            return newFilters;
        });
    };

    const handleToggleDropdown = (col) => {
        setOpenDropdown(prev => prev === col ? null : col);
        setSearchTerm('');
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50 rounded-t-lg">
                    <h3 className="text-lg font-bold text-gray-800">Filtrar Resultados</h3>
                    <button
                        onClick={() => { onApply(tempFilters); onClose(); }}
                        className="text-gray-400 hover:text-gray-600 focus:outline-none p-1"
                        title="Aplicar filtros y cerrar"
                    >
                        <Icons.X size={24} />
                    </button>
                </div>
                <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 content-start pb-20">
                    {columns.map(col => {
                        const uniqueValues = getCascadedUniqueValues(col);
                        const selectedValues = tempFilters[col] || [];
                        const isOpen = openDropdown === col;
                        const displayedValues = isOpen && searchTerm
                            ? uniqueValues.filter(val => val.toString().toLowerCase().includes(searchTerm.toLowerCase()))
                            : uniqueValues;

                        return (
                            <div key={col} className="relative">
                                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">{col}</label>

                                <button
                                    onClick={() => handleToggleDropdown(col)}
                                    className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-left text-sm flex justify-between items-center focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
                                >
                                    <span className="truncate mr-2">
                                        {selectedValues.length === 0
                                            ? "Todos"
                                            : `${selectedValues.length} seleccionado${selectedValues.length !== 1 ? 's' : ''}`}
                                    </span>
                                    <Icons.ChevronDown size={16} className={`text-gray-500 transition-transform ${isOpen ? 'transform rotate-180' : ''}`} />
                                </button>

                                {isOpen && (
                                    <div className="absolute z-50 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 flex flex-col sm:text-sm border border-gray-200">
                                        <div className="p-2 border-b border-gray-100">
                                            <input
                                                type="text"
                                                className="w-full border border-gray-300 rounded text-sm px-2 py-1 focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
                                                placeholder="Buscar..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                        </div>
                                        <div className="overflow-y-auto flex-1">
                                            {displayedValues.length === 0 ? (
                                                <div className="px-4 py-2 text-gray-500 italic">Sin opciones</div>
                                            ) : (
                                                displayedValues.map((val, idx) => (
                                                    <label key={idx} className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            className="h-4 w-4 text-accent border-gray-300 rounded focus:ring-accent mr-3"
                                                            checked={selectedValues.includes(val)}
                                                            onChange={() => toggleFilterValue(col, val)}
                                                        />
                                                        <span className="text-gray-900 block truncate">{val.toString()}</span>
                                                    </label>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default FilterPopup;
