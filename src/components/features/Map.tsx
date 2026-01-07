import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Station } from '../../types';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
    stations: Station[];
    selectedStation: Station | null;
    onStationSelect: (station: Station) => void;
}

const GERMANY_CENTER: [number, number] = [51.1657, 10.4515];
const DEFAULT_ZOOM = 6;

const MapUpdater: React.FC<{ selectedStation: Station | null, stations: Station[] }> = ({ selectedStation, stations }) => {
    const map = useMap();

    useEffect(() => {
        if (selectedStation) {
            map.flyTo([selectedStation.lat, selectedStation.lng], 13, {
                duration: 1.5,
            });
        }
    }, [selectedStation, map]);

    useEffect(() => {
        if (stations.length > 0 && !selectedStation) {
            const bounds = L.latLngBounds(stations.map(s => [s.lat, s.lng]));
            map.flyToBounds(bounds, { padding: [50, 50], duration: 1.5 });
        }
    }, [stations, map, selectedStation]);

    useEffect(() => {
        const handleResize = () => {
            map.invalidateSize();
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [map]);

    return null;
};

export const Map: React.FC<MapProps> = ({ stations, selectedStation, onStationSelect }) => {
    return (
        <MapContainer 
            center={GERMANY_CENTER} 
            zoom={DEFAULT_ZOOM} 
            scrollWheelZoom={true} 
            className="w-full h-full z-0 outline-none"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />
            
            <MapUpdater selectedStation={selectedStation} stations={stations} />

            {stations.map(station => (
                <Marker 
                    key={station.id} 
                    position={[station.lat, station.lng]}
                    eventHandlers={{
                        click: () => onStationSelect(station),
                    }}
                >
                    <Popup>
                        <div className="p-1">
                            <h3 className="font-bold text-gray-800">{station.name}</h3>
                            <p className="text-gray-500 text-sm">{station.city}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
};
