import React from 'react';
import Icons from './Icons';

const Sidebar = ({ isCollapsed, toggleSidebar, onMouseEnter, onMouseLeave, activeView, setActiveView }) => {
    const getLinkClasses = (viewName) => `flex items-center h-12 rounded-md hover:bg-black/20 hover:text-white transition-colors mb-1 cursor-pointer ${activeView === viewName ? 'bg-black/25 text-white' : ''}`;

    return (
        <aside className={`bg-accent text-white flex flex-col flex-shrink-0 ${isCollapsed ? 'collapsed' : ''}`} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
            <div className="flex items-center h-16 flex-shrink-0 overflow-hidden">
                <div className="w-14 flex-shrink-0 flex justify-center items-center">
                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-md hover:bg-black/20 focus:outline-none text-white transition-colors"
                    >
                        <Icons.Menu size={24} />
                    </button>
                </div>
                <span className={`text-lg font-bold whitespace-nowrap transition-all duration-300 origin-left ${isCollapsed ? 'opacity-0 w-0 scale-95' : 'opacity-100 w-auto scale-100'}`}>
                    Estado de Contrato
                </span>
            </div>

            <nav className="flex-1 mt-4 overflow-y-auto overflow-x-hidden px-0">
                <div onClick={() => setActiveView('inicio')} className={getLinkClasses('inicio')}>
                    <span className="sidebar-icon-wrapper">
                        <Icons.Home size={24} />
                    </span>
                    <span className="sidebar-text">Inicio</span>
                </div>
                <div onClick={() => setActiveView('personal')} className={getLinkClasses('personal')}>
                    <span className="sidebar-icon-wrapper">
                        <Icons.Users size={24} />
                    </span>
                    <span className="sidebar-text">Gestor de Personal</span>
                </div>
            </nav>

            <div className={`flex justify-center items-center transition-all ${isCollapsed ? 'py-4 w-full' : 'p-4'}`}>
                {isCollapsed ? (
                    <img
                        src="https://iili.io/KMe3A92.png"
                        alt="Logo SK"
                        className="h-8 w-8 object-contain"
                    />
                ) : (
                    <img
                        src="https://iili.io/fosWXt4.png"
                        alt="Empresas SK"
                        className="h-10 object-contain"
                    />
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
