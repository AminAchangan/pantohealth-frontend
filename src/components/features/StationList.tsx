import React from 'react';
import type { Station } from '../../types';
import { Input } from '../ui/Input';
import { Search, MapPin, Train } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface StationListProps {
  stations: Station[];
  filter: string;
  onFilterChange: (value: string) => void;
  onSelectStation: (station: Station) => void;
  selectedStationId?: number;
  loading: boolean;
  error: string | null;
}

export const StationList: React.FC<StationListProps> = ({
  stations,
  filter,
  onFilterChange,
  onSelectStation,
  selectedStationId,
  loading,
  error
}) => {
  return (
    <div className="flex flex-col h-full bg-white/90 backdrop-blur-sm border-r border-gray-100 z-10 w-full max-w-md shadow-2xl">
      <div className="p-6 pb-4 bg-white/50 sticky top-0 z-20 backdrop-blur-md">
        <div className="mb-6">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            PANTOhealth
          </h1>
          <p className="text-sm text-gray-500 mt-1">Germany Train Stations</p>
        </div>
        
        <Input 
          placeholder="Filter by city..." 
          value={filter} 
          onChange={(e) => onFilterChange(e.target.value)}
          icon={<Search size={18} />}
          className="shadow-sm"
        />
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2 custom-scrollbar pt-1">
        {loading && (
           <div className="flex justify-center items-center py-10">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
           </div>
        )}

        {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm text-center">
                {error}
            </div>
        )}

        {!loading && !error && stations.length === 0 && (
            <div className="text-center py-10 text-gray-400">
                <p>No stations found.</p>
                <button 
                  onClick={() => onFilterChange('')}
                  className="mt-2 text-primary text-sm font-medium hover:underline"
                >
                  Clear filter
                </button>
            </div>
        )}

        <AnimatePresence>
          {!loading && stations.map((station) => (
            <motion.div
              key={station.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={() => onSelectStation(station)}
              layout
              className={`
                group p-4 rounded-xl cursor-pointer border transition-all duration-200
                ${selectedStationId === station.id 
                  ? 'bg-primary/5 border-primary shadow-md scale-[1.02]' 
                  : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-200'
                }
              `}
            >
              <div className="flex items-start gap-3">
                <div className={`
                    p-2 rounded-lg transition-colors
                    ${selectedStationId === station.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary'}
                `}>
                    <Train size={20} />
                </div>
                <div>
                  <h3 className={`font-semibold transition-colors ${selectedStationId === station.id ? 'text-primary' : 'text-gray-800'}`}>
                    {station.name}
                  </h3>
                  <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                    <MapPin size={12} />
                    <span>{station.city}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      <div className="p-4 bg-white/50 text-center text-xs text-gray-400 border-t border-gray-100">
        {stations.length} stations displayed
      </div>
    </div>
  );
};
