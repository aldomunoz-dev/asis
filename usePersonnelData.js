import { useState, useEffect } from 'react';

export const usePersonnelData = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPersonnel = async () => {
            try {
                const response = await fetch('/DM_PERSONAL_CONTRATADO2.json');
                if (!response.ok) {
                    throw new Error(`Failed to load data: ${response.statusText}`);
                }
                const jsonData = await response.json();
                setData(jsonData);
                setLoading(false);
            } catch (err) {
                console.error("Error loading personnel data:", err);
                setError(err.message);
                setLoading(false);
            }
        };

        fetchPersonnel();
    }, []);

    return { data, loading, error };
};
