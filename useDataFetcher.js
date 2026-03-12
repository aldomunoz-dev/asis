import { useState, useEffect } from 'react';

export function useDataFetcher() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/DB_PRUEBAS V5.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const jsonData = await response.json();

            // Transform keys as per the original logic
            const projectsRaw = jsonData.DM_PROYECTOS || [];
            const usersRaw = jsonData.DM_USUARIOS || [];
            const appsRaw = jsonData.DM_APPS || [];
            const cuentasRaw = jsonData.DM_CUENTAS_EDC || [];
            const ingresoRaw = jsonData.DM_INGRESO || [];

            const mappedProjects = projectsRaw.map(item => ({
                ...item,
                pep: item["PEP"],
                nombre: item["PROYECTO"] || item["NOMBRE PROYECTO CLIENTE"],
                sociedad: item["CODIGO SOCIEDAD"],
                anio: item["AÑO"]
            }));

            const mappedApps = appsRaw.map(app => ({
                position: app.POSICION,
                name: app.APP,
                url: app["URL APP"],
                icon: app["URL IMAGEN"]
            }));

            setData({
                projects: mappedProjects,
                users: usersRaw,
                apps: mappedApps,
                cuentas: cuentasRaw,
                ingresoData: ingresoRaw
            });
        } catch (e) {
            console.error("Failed to fetch DB:", e);
            setError(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return { data, loading, error, refetch: fetchData };
}
