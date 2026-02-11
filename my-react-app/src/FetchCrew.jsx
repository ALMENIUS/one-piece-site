import { useEffect, useState } from 'react';

 const [crew, setCrew] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCrew = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/crew');
                if (!res.ok) throw new Error('Failed to fetch crew');
    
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

    if (loading) return <p>Loading crew...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    return crew;

export default fetchCrew;