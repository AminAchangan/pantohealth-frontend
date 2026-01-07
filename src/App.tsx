import { useState, useEffect, useMemo } from 'react';
import type { Station } from './types';
import { fetchStations } from './services/api';
import { StationList } from './components/features/StationList';
import { Map } from './components/features/Map';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDebounce } from './hooks/useDebounce';

function App() {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('');
  const debouncedFilter = useDebounce(filter, 300);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  
  const [showSidebar, setShowSidebar] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchStations();
        setStations(data);
      } catch (error) {
        setError('Failed to load station data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredStations = useMemo(() => {
    if (!debouncedFilter) return stations;
    const lowerFilter = debouncedFilter.toLowerCase();
    
    return stations.filter(s => 
      s.city.toLowerCase().includes(lowerFilter) || 
      s.name.toLowerCase().includes(lowerFilter) 
    );
  }, [stations, debouncedFilter]);

  const handleStationSelect = (station: Station) => {
    setSelectedStation(station);

    if (window.innerWidth < 768) {
      setShowSidebar(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden relative">
      <button 
        className="md:hidden absolute top-4 right-4 z-50 p-2 bg-white rounded-lg shadow-lg text-gray-700 border border-gray-100"
        onClick={() => setShowSidebar(!showSidebar)}
      >
        {showSidebar ? <X size={24} /> : <Menu size={24} />}
      </button>

      <AnimatePresence mode="wait">
        {(showSidebar || window.innerWidth >= 768) && (
          <motion.aside 
             initial={{ x: -100, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             exit={{ x: -320, opacity: 0 }}
             transition={{ type: "spring", stiffness: 300, damping: 30 }}
             className={`
               absolute md:relative h-full z-40 w-full md:w-[400px] flex-shrink-0
               border-r border-gray-200 shadow-2xl md:shadow-none
             `}
          >
            <StationList 
              stations={filteredStations}
              filter={filter}
              onFilterChange={setFilter}
              onSelectStation={handleStationSelect}
              selectedStationId={selectedStation?.id}
              loading={loading}
              error={error}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      <main className="flex-1 h-full w-full relative">
        <Map 
          stations={filteredStations} 
          selectedStation={selectedStation} 
          onStationSelect={handleStationSelect}
        />
      </main>
    </div>
  );
}

export default App;
