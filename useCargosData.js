import { useState, useEffect } from 'react';

export const useCargosData = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCargos = async () => {
            try {
                const response = await fetch('/DM-CARGOS.json');
                if (!response.ok) {
                    throw new Error(`Failed to load data: ${response.statusText}`);
                }
                const jsonData = await response.json();
                setData(jsonData);
                setLoading(false);
            } catch (err) {
                console.error("Error loading cargos data:", err);
                setError(err.message);
                setLoading(false);
            }
        };

        fetchCargos();
    }, []);

    return { data, loading, error };
};
