import React, { useState, useRef, useEffect, useMemo } from 'react';
import Icons from './Icons';

const AppsPopup = ({ isOpen, onClose, apps = [] }) => {
    const popupRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (e) => {
            if (popupRef.current && !popupRef.current.contains(e.target) && !e.target.closest('#apps-menu-button')) {
                onClose();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const maxPos = Math.max(12, ...apps.map(a => a.position || 0));
    const slots = Array.from({ length: maxPos }, (_, i) => i + 1);

    return (
        <div ref={popupRef} className="absolute top-7 mt-1 right-4 w-80 bg-white rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 z-50 p-4 max-h-96 overflow-y-auto">
            <div className="grid grid-cols-3 gap-4">
                {slots.map(pos => {
                    const app = apps.find(a => a.position === pos);
                    return (
                        <div key={pos} className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer h-24">
                            {app ? (
                                <a href={app.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center w-full h-full justify-center">
                                    <img src={app.icon} alt={app.name} className="w-10 h-10 object-contain mb-2" onError={(e) => { e.target.src = 'https://via.placeholder.com/40' }} />
                                    <span className="text-xs text-center text-gray-700 font-medium leading-tight line-clamp-2">{app.name}</span>
                                </a>
                            ) : (
                                <div className="w-full h-full"></div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const UserPopup = ({ isOpen, onClose, user, allUsers, onSwitchUser }) => {
    const popupRef = useRef(null);

    // Create unique users list
    const uniqueUsersList = useMemo(() => {
        if (!allUsers) return [];
        const map = new Map();
        allUsers.forEach(u => {
            if (!map.has(u.CORREO)) {
                map.set(u.CORREO, u);
            }
        });
        return Array.from(map.values());
    }, [allUsers]);

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (e) => {
            if (popupRef.current && !popupRef.current.contains(e.target) && !e.target.closest('#user-menu-button')) {
                onClose();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div ref={popupRef} className="absolute top-8 right-4 mt-1 w-80 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
            <div className="p-4">
                <div className="flex items-center mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white text-2xl font-bold flex-shrink-0">
                        {user.name ? user.name.charAt(0) : "U"}
                    </div>
                    <div className="ml-3 overflow-hidden">
                        <p className="text-sm font-semibold text-gray-900 truncate">{user.name || "Usuario"}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email || ""}</p>
                    </div>
                </div>

                <div className="mb-4">
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Cambiar Usuario (Test)</label>
                    <select
                        className="block w-full pl-2 pr-8 py-1.5 text-xs border-gray-300 focus:outline-none focus:ring-accent focus:border-accent rounded-md border"
                        value={user.email}
                        onChange={(e) => onSwitchUser(e.target.value)}
                    >
                        {uniqueUsersList.map(u => (
                            <option key={u.CORREO} value={u.CORREO}>{u.NOMBRE} ({u["ROL EDC"]})</option>
                        ))}
                    </select>
                </div>

                <div className="space-y-3">
                    <div><p className="text-xs text-gray-500">Rol Sistema</p><p className="text-sm font-medium text-gray-800">{user.role}</p></div>
                </div>
            </div>
        </div>
    );
};

const Header = ({ user, isUserPopupOpen, setUserPopupOpen, setActiveView, projects, selectedProjectPEP, onProjectChange, apps, allUsers, onSwitchUser, canSeeAllProjects }) => {
    const [isAppsOpen, setIsAppsOpen] = useState(false);

    return (
        <header className="bg-primary shadow-sm h-16 flex justify-between items-center px-6 flex-shrink-0 z-40 border-b border-gray-700">
            <div className="flex items-center gap-x-4">
                <h1 className="text-xl font-bold text-white">ASISTENCIA</h1>
                <select
                    value={selectedProjectPEP}
                    onChange={(e) => onProjectChange(e.target.value)}
                    className="bg-gray-800 border border-gray-600 text-white text-sm rounded-lg focus:ring-accent focus:border-accent block p-2 w-96"
                >
                    <option value="">Seleccionar Proyecto...</option>
                    {canSeeAllProjects && <option value="TODOS">TODOS LOS PROYECTOS</option>}

                    {projects && projects.map((project, index) => (
                        <option key={index} value={project.pep}>{project.pep} - {project.nombre}</option>
                    ))}
                </select>
            </div>

            <div className="flex items-center space-x-2">
                <button
                    onClick={() => setActiveView('configuracion')}
                    className="p-2 text-white rounded-full hover:bg-gray-800/60 transition-colors"
                    title="Configuración"
                >
                    <Icons.Settings size={20} />
                </button>

                <div className="relative">
                    <button
                        id="apps-menu-button"
                        onClick={() => setIsAppsOpen(!isAppsOpen)}
                        className={`p-2 rounded-full transition-colors text-white ${isAppsOpen ? 'bg-gray-800' : 'hover:bg-gray-800/60'}`}
                        title="Aplicaciones"
                    >
                        <Icons.Apps size={20} />
                    </button>
                    <AppsPopup isOpen={isAppsOpen} onClose={() => setIsAppsOpen(false)} apps={apps} />
                </div>

                <div className="flex items-center gap-2 relative">
                    <button
                        id="user-menu-button"
                        onClick={() => setUserPopupOpen(prev => !prev)}
                        className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-white font-bold shadow-md hover:bg-accent/90 transition-colors focus:outline-none"
                    >
                        {user.name ? user.name.charAt(0) : "U"}
                    </button>
                    <UserPopup
                        isOpen={isUserPopupOpen}
                        onClose={() => setUserPopupOpen(false)}
                        user={user}
                        allUsers={allUsers}
                        onSwitchUser={onSwitchUser}
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
