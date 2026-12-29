import { useEffect, useState } from "react";

export function useGeolocation() {
  const [state, setState] = useState({
    loading: true,
    error: null,
    coordinates: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        loading: false,
        error: "Geolocalização não suportada",
        coordinates: null,
      });
      console.log(state)
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setState({
          loading: false,
          error: null,
          coordinates: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          },
        });
       
      },

      (error) => {
        setState({
          loading: false,
          error: error.message,
          coordinates: null,
        });
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);
 console.log(state)
  return state;
}



