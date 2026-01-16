
import React from 'react';
import * as Icons from 'lucide-react';
import { GRID_ITEMS } from '../constants';

interface ActionGridProps {
  onItemClick: (id: string) => void;
}

const ActionGrid: React.FC<ActionGridProps> = ({ onItemClick }) => {
  return (
    <div className="p-4 grid grid-cols-3 gap-3">
      {GRID_ITEMS.map((item) => {
        const IconComponent = (Icons as any)[item.icon];
        return (
          <button
            key={item.id}
            onClick={() => onItemClick(item.id)}
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center gap-2 shadow-sm border border-gray-100 active:scale-95 transition-transform"
          >
            <div className={`p-2 rounded-lg bg-gray-50 ${item.color}`}>
              {IconComponent && <IconComponent className="w-6 h-6" />}
            </div>
            <span className="text-[11px] font-semibold text-gray-700 text-center leading-tight">
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ActionGrid;
