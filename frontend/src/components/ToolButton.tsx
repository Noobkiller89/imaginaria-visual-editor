import React from 'react';
import { cn } from '../utils/cn';

interface ToolButtonProps {
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
    variant?: 'default' | 'danger';
    active?: boolean;
}

export const ToolButton: React.FC<ToolButtonProps> = ({ icon, label, onClick, variant = 'default', active }) => {
    return (
        <button
            onClick={onClick}
            title={label}
            className={cn(
                "p-3 rounded-xl transition-all flex items-center justify-center w-12 h-12 flex-shrink-0 relative group",
                active
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                    : variant === 'danger'
                        ? "text-red-400 hover:bg-red-500/20"
                        : "text-zinc-400 hover:bg-white/10 hover:text-white"
            )}
        >
            {icon}
            <span className="absolute left-full ml-4 px-2 py-1 bg-zinc-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                {label}
            </span>
        </button>
    );
};
