import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import InicioView from './views/InicioView';
import ConfiguracionView from './views/ConfiguracionView';
import PersonalView from './views/PersonalView';

import useLocalStorage from './hooks/useLocalStorage';
import { useDataFetcher } from './hooks/useDataFetcher';

const App = () => {
    const [isSidebarCollapsed, setSidebarCollapsed] = useState(true);
    const [isHoveringSidebar, setIsHoveringSidebar] = useState(false);
    const [activeView, setActiveView] = useState('inicio');
    const [isUserPopupOpen, setUserPopupOpen] = useState(false);
    const [selectedProjectPEP, setSelectedProjectPEP] = useState('');

    // Persistence Hooks
    const [projects, setProjects] = useLocalStorage('edc_projects', []);
    const [users, setUsers] = useLocalStorage('edc_users', []);
    const [apps, setApps] = useLocalStorage('edc_apps', []);
    const [cuentas, setCuentas] = useLocalStorage('edc_cuentas', []);
    const [ingresoData, setIngresoData] = useLocalStorage('edc_ingreso', []);

    // Active User Logic
    const [activeUserEmail, setActiveUserEmail] = useLocalStorage('edc_active_user_email', '');

    // Data Fetcher
    const { data: fetchedData, loading, error, refetch } = useDataFetcher();

    useEffect(() => {
        if (fetchedData) {
            // Only update if local storage is empty or forcing an update (could be refined)
            // For now, let's assume we want to sync on load if valid data comes in.
            // Or we can rely on manual reset. 
            // The constraint is user said: "System must load automatically".
            // So we populate if we have data.

            if (fetchedData.projects.length > 0) setProjects(fetchedData.projects);
            if (fetchedData.users.length > 0) setUsers(fetchedData.users);
            if (fetchedData.apps.length > 0) setApps(fetchedData.apps);
            if (fetchedData.cuentas.length > 0) setCuentas(fetchedData.cuentas);
            if (fetchedData.ingresoData.length > 0) setIngresoData(fetchedData.ingresoData);
        }
    }, [fetchedData, setProjects, setUsers, setApps, setCuentas, setIngresoData]);

    useEffect(() => {
        let timeout;
        if (!isSidebarCollapsed && !isHoveringSidebar) timeout = setTimeout(() => setSidebarCollapsed(true), 2000);
        return () => clearTimeout(timeout);
    }, [isSidebarCollapsed, isHoveringSidebar]);

    const deleteProject = useCallback((index) => setProjects(prev => prev.filter((_, i) => i !== index)), [setProjects]);

    const activeUser = useMemo(() => {
        if (users.length === 0) return { name: "Invitado", email: "", role: "", position: "" };

        const found = users.find(u => u.CORREO === activeUserEmail);
        if (found) return { name: found.NOMBRE, email: found.CORREO, role: found["ROL EDC"], position: "" };

        const u = users[0];
        return { name: u.NOMBRE, email: u.CORREO, role: u["ROL EDC"], position: "" };
    }, [users, activeUserEmail]);

    const accessibleProjects = useMemo(() => {
        if (!activeUser.email || users.length === 0) return [];
        const userPEPs = users.filter(u => u.CORREO === activeUser.email).map(u => u.PEP);

        if (userPEPs.includes("TODOS")) {
            return projects;
        }

        return projects.filter(p => userPEPs.includes(p.pep));
    }, [projects, users, activeUser]);

    const canSeeAllProjects = useMemo(() => {
        if (!activeUser.email || users.length === 0) return false;
        return users.filter(u => u.CORREO === activeUser.email).map(u => u.PEP).includes("TODOS");
    }, [users, activeUser]);

    useEffect(() => {
        if (selectedProjectPEP) {
            if (selectedProjectPEP === "TODOS" && !canSeeAllProjects) {
                setSelectedProjectPEP('');
            } else if (selectedProjectPEP !== "TODOS" && !accessibleProjects.some(p => p.pep === selectedProjectPEP)) {
                setSelectedProjectPEP('');
            }
        }
    }, [selectedProjectPEP, accessibleProjects, canSeeAllProjects]);

    const handleResetStorage = () => {
        if (confirm('¿Reiniciar aplicación y recargar datos desde el servidor?')) {
            localStorage.removeItem('edc_projects');
            localStorage.removeItem('edc_users');
            localStorage.removeItem('edc_apps');
            localStorage.removeItem('edc_cuentas');
            localStorage.removeItem('edc_ingreso');
            localStorage.removeItem('edc_active_user_email');
            window.location.reload();
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">
            <Sidebar
                isCollapsed={isSidebarCollapsed}
                toggleSidebar={() => setSidebarCollapsed(!isSidebarCollapsed)}
                activeView={activeView}
                setActiveView={setActiveView}
                onMouseEnter={() => setIsHoveringSidebar(true)}
                onMouseLeave={() => setIsHoveringSidebar(false)}
            />
            <div className="flex-1 flex flex-col min-w-0">
                <Header
                    user={activeUser}
                    isUserPopupOpen={isUserPopupOpen}
                    setUserPopupOpen={setUserPopupOpen}
                    setActiveView={setActiveView}
                    projects={accessibleProjects}
                    selectedProjectPEP={selectedProjectPEP}
                    onProjectChange={setSelectedProjectPEP}
                    apps={apps}
                    allUsers={users}
                    onSwitchUser={setActiveUserEmail}
                    canSeeAllProjects={canSeeAllProjects}
                />
                {activeView === 'inicio' && <InicioView />}
                {activeView === 'personal' && <PersonalView selectedProjectPEP={selectedProjectPEP} />}
                {activeView === 'configuracion' &&
                    <ConfiguracionView
                        projects={projects}
                        users={users}
                        deleteProject={deleteProject}
                        importData={() => { }} // Legacy import removed/replaced
                        ingresoData={ingresoData}
                        selectedProjectPEP={selectedProjectPEP}
                        activeUser={activeUser}
                        loadingStatus={{ loading, error }}
                        onResetStorage={handleResetStorage}
                    />
                }
            </div>
        </div>
    );
};

export default App;
