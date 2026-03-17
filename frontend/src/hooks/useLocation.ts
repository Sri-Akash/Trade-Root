import { useState, useEffect } from 'react';
import { useLocationStore } from '../context/stores';

export function useGeolocation() {
  const { setCoordinates, setAddress } = useLocationStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords: [number, number] = [
          position.coords.longitude,
          position.coords.latitude,
        ];
        setCoordinates(coords);

        // Reverse geocoding (optional - would need a service like Nominatim)
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`
          );
          const data = await response.json();
          setAddress(data.display_name || 'Location found');
        } catch (err) {
          console.error('Reverse geocoding failed:', err);
        }

        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  };

  return { getCurrentLocation, loading, error };
}

export function useDistance() {
  const calculateDistance = (
    coords1: [number, number],
    coords2: [number, number]
  ): number => {
    const R = 6371; // Earth's radius in km
    const dLat = degToRad(coords2[1] - coords1[1]);
    const dLon = degToRad(coords2[0] - coords1[0]);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(degToRad(coords1[1])) *
        Math.cos(degToRad(coords2[1])) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return parseFloat(distance.toFixed(2));
  };

  const isWithinRadius = (
    coords1: [number, number],
    coords2: [number, number],
    radiusKm: number
  ): boolean => {
    return calculateDistance(coords1, coords2) <= radiusKm;
  };

  return { calculateDistance, isWithinRadius };
}

function degToRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

export function useTradeChainMatcher() {
  const findChainTrades = async (
    userId: string,
    maxDepth: number = 5
  ): Promise<any[]> => {
    // This would call the backend matching algorithm
    // For now, return empty array
    return [];
  };

  return { findChainTrades };
}
