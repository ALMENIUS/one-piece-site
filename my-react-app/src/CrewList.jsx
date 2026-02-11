import './index.css'
import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';

function CrewList() {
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

    return (

        <div>
            <h3>Choose a crew member </h3>
            <div>
                <ul>
                    {crew.map(member => (
                        <li key={member.id}>
                            <NavLink to={`/crew/${member.id}`}>
                                {member.name} – {member.role}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default CrewList;