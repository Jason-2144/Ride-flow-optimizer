import React, { useEffect, useState } from 'react';
import { MapVisualizer } from './MapVisualizer';
import { H3Cluster, MapMetric, LocationType } from '../types';
import { AlertTriangle } from 'lucide-react';

interface MapData {
    clusters: H3Cluster[];
    metric: MapMetric;
    locationType: LocationType;
    center?: [number, number];
}

export const StandaloneMap: React.FC = () => {
    const [data, setData] = useState<MapData | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            const storedData = localStorage.getItem('rideflow_map_data');
            if (!storedData) {
                setError('No map data found. Please open this view from the main dashboard.');
                return;
            }
            const parsedData = JSON.parse(storedData);
            setData(parsedData);
        } catch (err) {
            setError('Failed to load map data.');
            console.error(err);
        }
    }, []);

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-slate-50 text-slate-600">
                <AlertTriangle className="w-12 h-12 text-amber-500 mb-4" />
                <h1 className="text-xl font-bold mb-2">Unable to Load Map</h1>
                <p>{error}</p>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="h-screen w-screen bg-slate-900">
            <MapVisualizer
                clusters={data.clusters}
                metric={data.metric}
                locationType={data.locationType}
                height="100vh"
            />
        </div>
    );
};
