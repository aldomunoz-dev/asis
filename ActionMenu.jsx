import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import Icons from '../Icons';

const ActionMenu = ({ onDelete, onView, isOpen, onToggle, onClose }) => {
    const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });
    const buttonRef = useRef(null);
    const menuRef = useRef(null);

    useEffect(() => {
        if (isOpen && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const scrollLeft = window.scrollX || document.documentElement.scrollLeft;

            const spaceBelow = window.innerHeight - rect.bottom;
            const menuHeight = 90;
            const openUpwards = spaceBelow < menuHeight;

            setMenuPos({
                top: openUpwards ? rect.top + scrollTop - ((onView && onDelete) ? 80 : 45) : rect.bottom + scrollTop + 5,
                left: rect.right + scrollLeft - 130
            });
        }
    }, [isOpen, onView, onDelete]);

    const handleToggle = (e) => {
        e.stopPropagation();
        onToggle();
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                isOpen &&
                buttonRef.current && !buttonRef.current.contains(event.target) &&
                menuRef.current && !menuRef.current.contains(event.target)
            ) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
            window.addEventListener('scroll', onClose, true);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener('scroll', onClose, true);
        };
    }, [isOpen, onClose]);

    return (
        <>
            <button ref={buttonRef} onClick={handleToggle} className={`p-1 rounded-full transition-colors ${isOpen ? 'bg-gray-100 text-gray-700' : 'hover:bg-gray-100 text-gray-500'}`}>
                <Icons.MoreVertical size={20} />
            </button>
            {isOpen && ReactDOM.createPortal(
                <div
                    ref={menuRef}
                    className="fixed bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-[9999] w-32 overflow-hidden"
                    style={{ top: menuPos.top, left: menuPos.left }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="py-1">
                        {onView && (
                            <button onClick={() => { onView(); onClose(); }} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                <Icons.Eye size={16} className="mr-2" /> Visualizar
                            </button>
                        )}
                        {onDelete && (
                            <button onClick={() => { onDelete(); onClose(); }} className="flex items-center w-full px-4 py-2 text-sm text-accent hover:bg-gray-100">
                                <Icons.Trash size={16} className="mr-2" /> Eliminar
                            </button>
                        )}
                    </div>
                </div>, document.body
            )}
        </>
    );
};

export default ActionMenu;
