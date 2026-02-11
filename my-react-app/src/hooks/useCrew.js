import { useEffect, useState } from "react";

function useCrew() {
    const [crew, setCrew] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCrew = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/crew");
                if (!res.ok) throw new Error("Failed to fetch crew");

                const data = await res.json();
                setCrew(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCrew();
    }, []);

    return { crew, loading, error };
}

export default useCrew;
