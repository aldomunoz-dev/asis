import React, { useState, useMemo } from 'react';
import Icons from '../components/Icons';
import FilterChips from '../components/ui/FilterChips';
import FilterPopup from '../components/FilterPopup';
import ActionMenu from '../components/ui/ActionMenu';

const ProjectDetailModal = ({ isOpen, onClose, project }) => {
    if (!isOpen || !project) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-gray-200 flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Detalle de Proyecto</h3>
                        <p className="text-sm text-gray-500">{project.pep} - {project.nombre}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-500"><Icons.X size={24} /></button>
                </div>
                <div className="p-6 overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        {Object.entries(project).map(([key, value]) => {
                            return (
                                <div key={key} className="bg-gray-50 p-3 rounded border border-gray-200 break-all">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">{key}</span>
                                    <span className="block text-gray-900">{value !== null && value !== undefined ? value.toString() : '-'}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProyectosView = ({ projects, activeFilters, onRemoveFilter, onClearAll }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [activeMenuIndex, setActiveMenuIndex] = useState(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const itemsPerPage = 8;

    const totalPages = Math.ceil(projects.length / itemsPerPage);

    const currentProjects = useMemo(() => {
        const indexOfLastItem = currentPage * itemsPerPage;
        const indexOfFirstItem = indexOfLastItem - itemsPerPage;
        return projects.slice(indexOfFirstItem, indexOfLastItem);
    }, [projects, currentPage]);

    React.useEffect(() => {
        setCurrentPage(1);
    }, [projects.length]);

    return (
        <div className="flex flex-col h-full">
            {Object.keys(activeFilters).length > 0 && (
                <div className="px-6 pt-4 pb-0">
                    <FilterChips filters={activeFilters} onRemoveFilter={onRemoveFilter} onClearAll={onClearAll} />
                </div>
            )}
            <div className="p-6 pt-2 flex-1 overflow-hidden flex flex-col">
                {projects.length === 0 ? (
                    <div className="text-gray-500 text-center mt-10">No se encontraron proyectos con los filtros seleccionados.</div>
                ) : (
                    <div className="bg-white rounded-lg shadow flex flex-col h-full overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="text-white">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">PEP</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">Proyecto</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">Est. Const.</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">Est. Econ.</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider whitespace-nowrap sticky-col-right bg-[#C8102E99]"></th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {currentProjects.map((project, index) => (
                                        <tr key={project.pep + index} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{project.pep}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.nombre}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project["ESTADO CONSTRUCCION"] || '-'}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project["ESTADO ECONOMICO"] || '-'}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium sticky-col-right">
                                                <ActionMenu
                                                    onView={() => setSelectedProject(project)}
                                                    isOpen={activeMenuIndex === index}
                                                    onToggle={() => setActiveMenuIndex(activeMenuIndex === index ? null : index)}
                                                    onClose={() => setActiveMenuIndex(null)}
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 mt-auto">
                            <div className="flex-1 flex justify-between items-center">
                                <p className="text-sm text-gray-700">Página <span className="font-medium">{currentPage}</span> de <span className="font-medium">{totalPages || 1}</span></p>
                                <div className="flex space-x-2">
                                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronLeft size={16} /></button>
                                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronRight size={16} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <ProjectDetailModal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} project={selectedProject} />
        </div>
    );
};

const UserDetailModal = ({ isOpen, onClose, user }) => {
    if (!isOpen || !user) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-gray-200 flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Detalle de Usuario</h3>
                        <p className="text-sm text-gray-500">{user.NOMBRE}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-500"><Icons.X size={24} /></button>
                </div>
                <div className="p-6 overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        {Object.entries(user).map(([key, value]) => (
                            <div key={key} className="bg-gray-50 p-3 rounded border border-gray-200 break-all">
                                <span className="block text-xs font-semibold text-gray-500 uppercase mb-1">{key}</span>
                                <span className="block text-gray-900">{value !== null && value !== undefined ? value.toString() : '-'}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const UsuariosView = ({ rawUsersData, activeFilters, onRemoveFilter, onClearAll }) => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [activeMenuIndex, setActiveMenuIndex] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const uniqueUsers = useMemo(() => {
        if (!rawUsersData || rawUsersData.length === 0) return [];
        const map = new Map();
        rawUsersData.forEach(item => { if (!map.has(item.CORREO)) map.set(item.CORREO, item); });
        return Array.from(map.values());
    }, [rawUsersData]);

    const totalPages = Math.ceil(uniqueUsers.length / itemsPerPage);
    const paginatedUsers = useMemo(() => {
        const indexOfLastItem = currentPage * itemsPerPage;
        const indexOfFirstItem = indexOfLastItem - itemsPerPage;
        return uniqueUsers.slice(indexOfFirstItem, indexOfLastItem);
    }, [uniqueUsers, currentPage]);

    React.useEffect(() => {
        setCurrentPage(1);
        setActiveMenuIndex(null);
    }, [uniqueUsers.length]);

    if (rawUsersData === null) {
        return (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md shadow-sm flex mb-6">
                <div className="flex-shrink-0"><Icons.Alert className="h-5 w-5 text-yellow-400" /></div>
                <div className="ml-3"><p className="text-sm text-yellow-700">Debes seleccionar un proyecto en la barra superior para su configuración de usuarios.</p></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {Object.keys(activeFilters).length > 0 && (
                <div className="px-6 pt-4 pb-0">
                    <FilterChips filters={activeFilters} onRemoveFilter={onRemoveFilter} onClearAll={onClearAll} />
                </div>
            )}
            <div className="p-6 pt-2 flex-1 overflow-hidden flex flex-col">
                {uniqueUsers.length === 0 ? (
                    <div className="text-gray-500 text-center mt-10">No se encontraron usuarios.</div>
                ) : (
                    <div className="bg-white rounded-lg shadow flex flex-col h-full overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="text-white">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">Nombre</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">Correo</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">Rol</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider whitespace-nowrap sticky-col-right bg-[#C8102E99]"></th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {paginatedUsers.map((user, index) => (
                                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.NOMBRE}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.CORREO}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user["ROL EDC"]}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium sticky-col-right">
                                                <ActionMenu
                                                    onView={() => setSelectedUser(user)}
                                                    isOpen={activeMenuIndex === index}
                                                    onToggle={() => setActiveMenuIndex(activeMenuIndex === index ? null : index)}
                                                    onClose={() => setActiveMenuIndex(null)}
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 mt-auto">
                            <div className="flex-1 flex justify-between items-center">
                                <p className="text-sm text-gray-700">Página <span className="font-medium">{currentPage}</span> de <span className="font-medium">{totalPages || 1}</span></p>
                                <div className="flex space-x-2">
                                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronLeft size={16} /></button>
                                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronRight size={16} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <UserDetailModal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} user={selectedUser} rawUsersData={rawUsersData} />
        </div>
    );
};

const SistemaIngresosView = ({ projectPEP, data }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const filteredData = useMemo(() => {
        if (!projectPEP || !data) return [];
        return data.filter(item => item.PEP == projectPEP);
    }, [data, projectPEP]);

    const columns = useMemo(() => {
        if (filteredData.length === 0) return [];
        return Object.keys(filteredData[0]).filter(key => key !== 'PEP');
    }, [filteredData]);

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const currentItems = useMemo(() => {
        const indexOfLastItem = currentPage * itemsPerPage;
        const indexOfFirstItem = indexOfLastItem - itemsPerPage;
        return filteredData.slice(indexOfFirstItem, indexOfLastItem);
    }, [filteredData, currentPage]);

    React.useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) setCurrentPage(totalPages);
        else if (currentPage === 0 && totalPages > 0) setCurrentPage(1);
    }, [filteredData.length, totalPages, currentPage]);

    if (!projectPEP) {
        return (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md shadow-sm flex mb-6">
                <div className="flex-shrink-0"><Icons.Alert className="h-5 w-5 text-yellow-400" /></div>
                <div className="ml-3"><p className="text-sm text-yellow-700">Debes seleccionar un proyecto en la barra superior para ver su configuración de sistema.</p></div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="bg-white rounded-lg shadow flex flex-col h-full overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="text-white">
                            <tr>
                                {columns.map(col => (
                                    <th key={col} className="px-6 py-3 text-left font-medium uppercase tracking-wider whitespace-nowrap bg-[#C8102E99]">{col}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {currentItems.map((item, idx) => (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                    {columns.map(col => (
                                        <td key={col} className="px-6 py-4 whitespace-nowrap text-gray-900">
                                            {item[col] !== null && item[col] !== undefined ? item[col].toString() : '-'}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                    <div className="flex-1 flex justify-between items-center">
                        <p className="text-sm text-gray-700">Página <span className="font-medium">{currentPage}</span> de <span className="font-medium">{totalPages || 1}</span></p>
                        <div className="flex space-x-2">
                            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronLeft size={16} /></button>
                            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><Icons.ChevronRight size={16} /></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AlmacenamientoView = ({ loadingStatus, onReset }) => {
    return (
        <div className="p-6 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200 max-w-2xl">
                <h3 className="text-lg font-bold mb-4 flex items-center text-gray-800"><Icons.Database size={24} className="mr-2" />Conexión de Datos</h3>
                <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                        Estado de la conexión automática con <strong>DB_PRUEBAS V5.json</strong> (carpeta public).
                    </p>

                    {loadingStatus.loading && (
                        <div className="flex items-center text-blue-600 bg-blue-50 p-3 rounded">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                            Cargando datos...
                        </div>
                    )}

                    {loadingStatus.error && (
                        <div className="flex items-center text-red-600 bg-red-50 p-3 rounded">
                            <Icons.Alert size={16} className="mr-2" />
                            Error al cargar: {loadingStatus.error.message}
                        </div>
                    )}

                    {(!loadingStatus.loading && !loadingStatus.error) && (
                        <div className="flex items-center text-green-600 bg-green-50 p-3 rounded">
                            <Icons.Upload size={16} className="mr-2" />
                            Conexión establecida. Datos sincronizados.
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border border-gray-200 max-w-2xl">
                <h3 className="text-lg font-bold mb-4 flex items-center text-gray-800"><Icons.Save size={24} className="mr-2" />Almacenamiento Local</h3>
                <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm text-gray-600 mb-4">
                        Si experimenta problemas con la visualización de datos, puede limpiar el almacenamiento local para forzar una recarga completa desde el JSON.
                    </p>
                    <button onClick={onReset} className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-md hover:bg-red-100 flex items-center transition-colors">
                        <Icons.Trash size={16} className="mr-2" /> Limpiar y Recargar
                    </button>
                </div>
            </div>
        </div>
    );
};

const ConfiguracionView = ({ projects, users, deleteProject, importData, ingresoData, selectedProjectPEP, activeUser, loadingStatus, onResetStorage }) => {
    const [activeTab, setActiveTab] = useState('proyectos');
    const [sistemaSubTab, setSistemaSubTab] = useState('ingresos');

    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [projectFilters, setProjectFilters] = useState({});
    const [userFilters, setUserFilters] = useState({});

    const filteredProjects = useMemo(() => {
        return projects.filter(item => {
            return Object.entries(projectFilters).every(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) return true;

                if (Array.isArray(value)) {
                    return value.some(val => String(item[key]) === String(val));
                }
                return String(item[key]) === String(value);
            });
        });
    }, [projects, projectFilters]);

    const baseFilteredUsers = useMemo(() => {
        const userPEPs = users.filter(u => u.CORREO === activeUser.email).map(u => u.PEP);
        const hasGlobalAccess = userPEPs.includes("TODOS");

        if (!hasGlobalAccess) {
            if (!selectedProjectPEP) return null;
            return users.filter(u => u.PEP === selectedProjectPEP);
        } else {
            if (selectedProjectPEP === "TODOS") return users;
            if (selectedProjectPEP) return users.filter(u => u.PEP === selectedProjectPEP);
            return null;
        }
    }, [users, activeUser, selectedProjectPEP]);

    const filteredUsers = useMemo(() => {
        if (baseFilteredUsers === null) return null;
        return baseFilteredUsers.filter(item => {
            return Object.entries(userFilters).every(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) return true;

                if (Array.isArray(value)) {
                    return value.some(val => String(item[key]) === String(val));
                }
                return String(item[key]) === String(value);
            });
        });
    }, [baseFilteredUsers, userFilters]);

    const activeFilters = activeTab === 'proyectos' ? projectFilters : (activeTab === 'usuarios' ? userFilters : {});

    const handleApplyFilters = (newFilters) => {
        if (activeTab === 'proyectos') setProjectFilters(newFilters);
        if (activeTab === 'usuarios') setUserFilters(newFilters);
    };

    const handleRemoveFilter = (key, valueToRemove) => {
        const currentFilters = activeTab === 'proyectos' ? projectFilters : userFilters;
        const newFilters = { ...currentFilters };

        const currentValue = newFilters[key];

        if (Array.isArray(currentValue)) {
            const newValue = currentValue.filter(v => v !== valueToRemove);
            if (newValue.length === 0) delete newFilters[key];
            else newFilters[key] = newValue;
        } else {
            delete newFilters[key];
        }

        handleApplyFilters(newFilters);
    };

    const handleClearFilters = () => handleApplyFilters({});

    const getColumns = () => {
        if (activeTab === 'proyectos' && projects.length > 0) return Object.keys(projects[0]);
        if (activeTab === 'usuarios' && users.length > 0) return Object.keys(users[0]);
        return [];
    };

    const getDataForFilter = () => {
        if (activeTab === 'proyectos') return projects;
        if (activeTab === 'usuarios') return baseFilteredUsers || [];
        return [];
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'proyectos':
                return <ProyectosView
                    projects={filteredProjects}
                    activeFilters={projectFilters}
                    onRemoveFilter={handleRemoveFilter}
                    onClearAll={handleClearFilters}
                />;
            case 'usuarios':
                return <UsuariosView
                    rawUsersData={filteredUsers}
                    activeFilters={userFilters}
                    onRemoveFilter={handleRemoveFilter}
                    onClearAll={handleClearFilters}
                />;
            case 'sistema':
                if (sistemaSubTab === 'ingresos') {
                    return (
                        <div className="h-full">
                            <SistemaIngresosView projectPEP={selectedProjectPEP} data={ingresoData} />
                        </div>
                    );
                }
                return null;
            case 'almacenamiento':
                return <AlmacenamientoView loadingStatus={loadingStatus} onReset={onResetStorage} />;
            default: return null;
        }
    };

    const showFilterAction = activeTab === 'proyectos' || (activeTab === 'usuarios' && baseFilteredUsers !== null);

    return (
        <div className="flex flex-col h-full">
            <div className="bg-white border-b border-gray-200 flex items-center px-6 h-12 shrink-0">
                <h2 className="text-lg font-bold text-gray-800 mr-8">CONFIGURACIÓN</h2>
                <div className="flex space-x-4 h-full">
                    {['proyectos', 'usuarios', 'sistema', 'almacenamiento'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`tab-button capitalize ${activeTab === tab ? 'active' : ''}`}>{tab}</button>
                    ))}
                </div>
            </div>

            <div className="bg-gray-100 border-b border-gray-300 flex items-center px-6 h-10 shrink-0 justify-between">
                <div className="flex space-x-6 h-full items-center">
                    {activeTab === 'sistema' && (
                        <button
                            onClick={() => setSistemaSubTab('ingresos')}
                            className={`text-sm font-medium h-full border-b-2 transition-colors capitalize ${sistemaSubTab === 'ingresos' ? 'border-accent text-accent' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            Ingresos
                        </button>
                    )}
                </div>
                <div className="flex items-center space-x-2">
                    {showFilterAction && (
                        <button
                            onClick={() => setIsFilterModalOpen(true)}
                            className="p-2 bg-accent text-white rounded-full shadow-md hover:bg-accent/90 transition-colors focus:outline-none"
                            title="Filtrar"
                        >
                            <Icons.Filter size={16} />
                        </button>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-auto bg-gray-50">{renderContent()}</div>

            <FilterPopup
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                columns={getColumns()}
                data={getDataForFilter()}
                onApply={handleApplyFilters}
                initialFilters={activeFilters}
            />
        </div>
    );
};

export default ConfiguracionView;
