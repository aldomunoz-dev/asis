import React, { useState, useMemo, useEffect } from 'react';
import Icons from '../components/Icons';
import ActionMenu from '../components/ui/ActionMenu';
import FilterChips from '../components/ui/FilterChips';
import FilterPopup from '../components/FilterPopup';
import { usePersonnelData } from '../hooks/usePersonnelData';
import { useCargosData } from '../hooks/useCargosData';

const formatFullName = (worker) => {
    if (!worker) return '-';
    if (worker["NOMBRE COMPLETO"]) return worker["NOMBRE COMPLETO"];
    if (worker.nombre) return worker.nombre;
    const parts = [worker.primer_nombre, worker.segundo_nombre, worker.primer_apellido, worker.segundo_apellido];
    return parts.filter(Boolean).join(' ') || '-';
};

const PersonalDetailModal = ({ isOpen, onClose, data }) => {
    if (!isOpen || !data) return null;

    const formatValue = (val) => val !== null && val !== undefined && val !== '' ? val : '-';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-gray-200 flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Detalle de Personal</h3>
                        <p className="text-sm text-gray-500">{formatFullName(data)} - {data.RUT || data.rut}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-500"><Icons.X size={24} /></button>
                </div>
                <div className="p-6 overflow-y-auto">
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-3">Datos Personales</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">RUT</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.rut || data.RUT)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Número SAP</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.numero_sap)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Nombres</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(`${data.primer_nombre || ''} ${data.segundo_nombre || ''}`.trim())}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Apellidos</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(`${data.primer_apellido || ''} ${data.segundo_apellido || ''}`.trim())}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-3">Datos de Contrato y Cargo</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Tipo de Contrato</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.tipo_contrato)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Estado Contrato</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.estado_contrato)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Inicio de Contrato</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.fecha_inicio_contrato ? new Date(data.fecha_inicio_contrato).toLocaleDateString() : '')}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Término de Contrato</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.fecha_termino_contrato ? new Date(data.fecha_termino_contrato).toLocaleDateString() : '')}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200 lg:col-span-2">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Cargo ({formatValue(data.cargo_id)})</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.cargo)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200 lg:col-span-2">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Categoría ({formatValue(data.categoria_id)})</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.categoria)}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-3">Datos de la Sociedad</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="bg-gray-50 p-3 rounded border border-gray-200 lg:col-span-2">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Sociedad ({formatValue(data.sociedad)})</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.nombre_sociedad)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">División</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.division)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Subdivisión</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.subdivision)}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-3">Contacto y Asignación</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Email</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.email_trabajador)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Teléfono</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.telefono_trabajador)}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Código PEP</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data.PEP || data.pep)}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

const CargoDetailModal = ({ isOpen, onClose, data }) => {
    if (!isOpen || !data) return null;
    const formatValue = (val) => val !== null && val !== undefined && val !== '' ? val : '-';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-gray-200 flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Detalle de Cargo</h3>
                        <p className="text-sm text-gray-500">{data["NOMBRE DEL CARGO"]} - {data["CODIGO CARGO"]}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-500"><Icons.X size={24} /></button>
                </div>
                <div className="p-6 overflow-y-auto">
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-3">Información General</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Código Cargo</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["CODIGO CARGO"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Nombre del Cargo</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["NOMBRE DEL CARGO"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Descripción Cargo</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["DESCRIPCION CARGO"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Código Categoría</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["CODIGO CATEGORIA"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Categoría del Cargo</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["CATEGORIA DEL CARGO"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Cód. Cargo 2</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["CODIGO CARGO 2"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Estándar Categoría SKIC</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["ESTANDAR CATEGORIA SKIC"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Estado</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["ESTADO"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Empresa</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["EMPRESA"])}</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-3">Clasificación y Especialidad</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Tipo</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["TIPO"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Departamento</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["DEPARTAMENTO"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Disciplina</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["DISCIPLINA"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Código Especialidad</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["CODIGO ESPECIALIDAD"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Especialidad</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["ESPECIALIDAD"])}</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-md font-semibold text-gray-800 border-b pb-2 mb-3">Códigos EDC</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Código EDC</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["CODIGO EDC"])}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">Cuenta EDC</span>
                                    <span className="block text-gray-900 text-sm">{formatValue(data["CUENTA EDC"])}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PersonalView = ({ selectedProjectPEP }) => {
    const { data: personnelData, loading: perLoading, error: perError } = usePersonnelData();
    const { data: cargosData, loading: carLoading, error: carError } = useCargosData();
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedWorker, setSelectedWorker] = useState(null);
    const [selectedCargo, setSelectedCargo] = useState(null);
    const [activeMenuIndex, setActiveMenuIndex] = useState(null);
    const [activeTab, setActiveTab] = useState('maestras');
    const [activeMaestrasSubTab, setActiveMaestrasSubTab] = useState('personal');
    const [activeTurnoSubTab, setActiveTurnoSubTab] = useState('generar_turno');
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [activeFilters, setActiveFilters] = useState({});
    const itemsPerPage = 12;

    useEffect(() => {
        setActiveFilters({});
        setCurrentPage(1);
        setActiveMenuIndex(null);
    }, [activeMaestrasSubTab, activeTab]);

    useEffect(() => {
        setActiveMenuIndex(null);
    }, [currentPage]);

    const filteredPersonnel = useMemo(() => {
        if (!personnelData || !selectedProjectPEP) return [];

        let baseData = personnelData;
        if (selectedProjectPEP !== "TODOS") {
            baseData = personnelData.filter(worker => String(worker.PEP) === String(selectedProjectPEP));
        }

        return baseData.filter(item => {
            return Object.entries(activeFilters).every(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) return true;

                if (Array.isArray(value)) {
                    return value.some(val => String(item[key]) === String(val));
                }
                return String(item[key]) === String(value);
            });
        });
    }, [personnelData, selectedProjectPEP, activeFilters]);

    const filteredCargos = useMemo(() => {
        if (!cargosData) return [];
        return cargosData.filter(item => {
            return Object.entries(activeFilters).every(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) return true;
                if (Array.isArray(value)) {
                    return value.some(val => String(item[key]) === String(val));
                }
                return String(item[key]) === String(value);
            });
        });
    }, [cargosData, activeFilters]);

    const handleApplyFilters = (newFilters) => setActiveFilters(newFilters);

    const handleRemoveFilter = (key, valueToRemove) => {
        const currentFilters = { ...activeFilters };
        const currentValue = currentFilters[key];

        if (Array.isArray(currentValue)) {
            const newValue = currentValue.filter(v => v !== valueToRemove);
            if (newValue.length === 0) {
                delete currentFilters[key];
            } else {
                currentFilters[key] = newValue;
            }
        } else {
            delete currentFilters[key];
        }

        setActiveFilters(currentFilters);
    };

    const handleClearFilters = () => setActiveFilters({});

    const getColumns = () => {
        if (activeMaestrasSubTab === 'personal') {
            return personnelData && personnelData.length > 0 ? Object.keys(personnelData[0]) : [];
        } else {
            return cargosData && cargosData.length > 0 ? Object.keys(cargosData[0]) : [];
        }
    };

    const currentFilteredData = activeMaestrasSubTab === 'personal' ? filteredPersonnel : filteredCargos;
    const totalPages = Math.ceil(currentFilteredData.length / itemsPerPage);

    const currentData = useMemo(() => {
        const indexOfLastItem = currentPage * itemsPerPage;
        const indexOfFirstItem = indexOfLastItem - itemsPerPage;
        return currentFilteredData.slice(indexOfFirstItem, indexOfLastItem);
    }, [currentFilteredData, currentPage]);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) setCurrentPage(totalPages);
        else if (currentPage === 0 && totalPages > 0) setCurrentPage(1);
    }, [currentFilteredData.length, totalPages, currentPage]);

    useEffect(() => {
        setCurrentPage(1);
    }, [filteredPersonnel.length, cargosData?.length, selectedProjectPEP]);

    if (perLoading || carLoading) {
        return <div className="p-6 flex justify-center items-center h-full text-gray-500">Cargando datos...</div>;
    }

    if (perError || carError) {
        return <div className="p-6 flex justify-center items-center h-full text-red-500">Error: {perError || carError}</div>;
    }

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <div className="bg-white border-b border-gray-200 flex items-center px-6 h-12 shrink-0">
                <h2 className="text-lg font-bold text-gray-800 mr-8">GESTOR DE PERSONAL</h2>
                <div className="flex space-x-4 h-full">
                    <button
                        onClick={() => setActiveTab('maestras')}
                        className={`tab-button ${activeTab === 'maestras' ? 'active' : ''}`}
                    >
                        Maestras
                    </button>
                    <button
                        onClick={() => setActiveTab('turno')}
                        className={`tab-button ${activeTab === 'turno' ? 'active' : ''}`}
                    >
                        Turno
                    </button>
                </div>
            </div>

            <div className="bg-gray-100 border-b border-gray-300 flex items-center px-6 h-10 shrink-0 justify-between">
                <div className="flex space-x-6 h-full items-center">
                    {activeTab === 'maestras' && [
                        { id: 'personal', label: 'Personal' },
                        { id: 'cargos', label: 'Cargos' }
                    ].map(sub => (
                        <button
                            key={sub.id}
                            onClick={() => setActiveMaestrasSubTab(sub.id)}
                            className={`text-sm font-medium h-full border-b-2 transition-colors ${activeMaestrasSubTab === sub.id ? 'border-accent text-accent' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            {sub.label}
                        </button>
                    ))}
                    {activeTab === 'turno' && [
                        { id: 'generar_turno', label: 'Generar Turno' },
                        { id: 'asignar_turno', label: 'Asignar Turno' },
                        { id: 'calendario', label: 'Calendario' }
                    ].map(sub => (
                        <button
                            key={sub.id}
                            onClick={() => setActiveTurnoSubTab(sub.id)}
                            className={`text-sm font-medium h-full border-b-2 transition-colors ${activeTurnoSubTab === sub.id ? 'border-accent text-accent' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            {sub.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setIsFilterModalOpen(true)}
                        className={`p-2 border rounded-full shadow-sm transition-colors focus:outline-none ${activeTab === 'maestras' && Object.keys(activeFilters).length > 0 ? 'bg-accent text-white hover:bg-accent/90 border-transparent' : 'bg-white text-gray-500 border-gray-300 hover:bg-gray-50'}`}
                        title="Filtrar"
                    >
                        <Icons.Filter size={16} />
                    </button>
                    <button className="p-2 bg-white text-gray-500 border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors focus:outline-none" title="Descargar">
                        <Icons.Download size={16} />
                    </button>
                    <button className="p-2 bg-accent text-white rounded-full shadow-md hover:bg-accent/90 transition-colors focus:outline-none" title="Agregar">
                        <Icons.Plus size={16} />
                    </button>
                </div>
            </div>
            {activeTab === 'maestras' && Object.keys(activeFilters).length > 0 && (
                <div className="px-6 pt-4 pb-0 bg-gray-50">
                    <FilterChips filters={activeFilters} onRemoveFilter={handleRemoveFilter} onClearAll={handleClearFilters} />
                </div>
            )}

            <div className="p-6 flex-1 overflow-auto">
                {activeTab === 'maestras' ? (
                    activeMaestrasSubTab === 'personal' ? (
                        !selectedProjectPEP ? (
                            <div className="text-gray-500 text-center mt-10">
                                Por favor seleccione un proyecto en la parte superior para visualizar la maestra de personal.
                            </div>
                        ) : filteredPersonnel.length === 0 ? (
                            <div className="text-gray-500 text-center mt-10">
                                No se encontraron trabajadores para el proyecto con PEP {selectedProjectPEP}.
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg shadow flex flex-col h-full overflow-hidden">
                                <div className="overflow-x-auto flex-1">
                                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                                        <thead className="text-white sticky top-0 z-10">
                                            <tr>
                                                <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">RUT</th>
                                                <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">NOMBRE COMPLETO</th>
                                                <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">CARGO</th>
                                                <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">ESTADO</th>
                                                <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">PEP</th>
                                                <th className="px-6 py-3 text-right font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99] w-12"></th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {currentData.map((worker, idx) => (
                                                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{worker.RUT || worker.rut}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">{formatFullName(worker)}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{worker.CARGO || worker.cargo}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800`}>
                                                            {worker.ESTADO || worker.estado || 'Activo'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{worker.PEP || worker.pep}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right sticky-col-right">
                                                        <ActionMenu
                                                            onView={() => setSelectedWorker(worker)}
                                                            isOpen={activeMenuIndex === idx}
                                                            onToggle={() => setActiveMenuIndex(activeMenuIndex === idx ? null : idx)}
                                                            onClose={() => setActiveMenuIndex(null)}
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                                    <div className="flex-1 flex justify-between items-center">
                                        <p className="text-sm text-gray-700">Página <span className="font-medium">{currentPage}</span> de <span className="font-medium">{totalPages || 1}</span> ({filteredPersonnel.length} registros)</p>
                                        <div className="flex space-x-2">
                                            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronLeft size={16} /></button>
                                            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronRight size={16} /></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    ) : (
                        <div className="bg-white rounded-lg shadow flex flex-col h-full overflow-hidden">
                            <div className="overflow-x-auto flex-1">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                    <thead className="text-white sticky top-0 z-10">
                                        <tr>
                                            <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">CÓD. CARGO</th>
                                            <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">NOMBRE DEL CARGO</th>
                                            <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">CATEGORÍA</th>
                                            <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">TIPO</th>
                                            <th className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">DEPARTAMENTO</th>
                                            <th className="px-6 py-3 text-right font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99] w-12"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {currentData.map((cargo, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{cargo["CODIGO CARGO"]}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">{cargo["NOMBRE DEL CARGO"]}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{cargo["CATEGORIA DEL CARGO"]}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{cargo["TIPO"]}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{cargo["DEPARTAMENTO"]}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right sticky-col-right">
                                                    <ActionMenu
                                                        onView={() => setSelectedCargo(cargo)}
                                                        isOpen={activeMenuIndex === idx}
                                                        onToggle={() => setActiveMenuIndex(activeMenuIndex === idx ? null : idx)}
                                                        onClose={() => setActiveMenuIndex(null)}
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                                <div className="flex-1 flex justify-between items-center">
                                    <p className="text-sm text-gray-700">Página <span className="font-medium">{currentPage}</span> de <span className="font-medium">{totalPages || 1}</span> ({filteredCargos.length} registros)</p>
                                    <div className="flex space-x-2">
                                        <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronLeft size={16} /></button>
                                        <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronRight size={16} /></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                ) : (
                    <div className="flex justify-center items-center h-full text-gray-500 text-lg">
                        {activeTurnoSubTab === 'generar_turno' && 'Sección de Generar Turno (En desarrollo)'}
                        {activeTurnoSubTab === 'asignar_turno' && 'Sección de Asignar Turno (En desarrollo)'}
                        {activeTurnoSubTab === 'calendario' && 'Sección de Calendario (En desarrollo)'}
                    </div>
                )}
            </div>
            <PersonalDetailModal isOpen={!!selectedWorker} onClose={() => setSelectedWorker(null)} data={selectedWorker} />
            <CargoDetailModal isOpen={!!selectedCargo} onClose={() => setSelectedCargo(null)} data={selectedCargo} />
            <FilterPopup
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                columns={getColumns()}
                data={activeMaestrasSubTab === 'personal' ? (filteredPersonnel.length > 0 ? filteredPersonnel : (personnelData || [])) : (filteredCargos.length > 0 ? filteredCargos : (cargosData || []))}
                onApply={handleApplyFilters}
                initialFilters={activeFilters}
            />
        </div >
    );
};

export default PersonalView;
