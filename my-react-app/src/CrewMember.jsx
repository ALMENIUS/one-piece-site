import { useParams, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';

const PRONOUNS = {
    male: { subject: "he", possessive: "his" },
    female: { subject: "she", possessive: "her" },
    other: { subject: "they", possessive: "their" }
};

function CrewMember() {
    const { id } = useParams();

    const [member, setMember] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMember = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/crew/${id}`);
                if (!res.ok) throw new Error('Crew member not found');
                const data = await res.json();
                setMember(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMember();
    }, [id]);

    if (loading) return <p>Loading crew member...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (!member) return null;

    const pronouns =
        PRONOUNS[member.gender] ?? PRONOUNS.other;

    return (
        <div>
            <h1>{member.name}</h1>
            <h3>{member.role}</h3>

            <img
                src={`http://localhost:5000/images/${member.image}`}
                alt={member.name}
                style={{ width: '200px', borderRadius: '8px' }}
            />

            <p>
                {member.bio} and {pronouns.possessive} weapon is{" "}
                {pronouns.possessive} {member.weapon}.
            </p>

            <NavLink to="/list">← Back to List</NavLink>
        </div>
    );
}

export default CrewMember;
