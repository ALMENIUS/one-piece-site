import { useState, useEffect } from 'react'
import './index.css'
import Modal from './Modal.jsx'


function MyForm({crew}) {
    const [isOpen, setIsOpen] = useState(false);
    const [errors, setErrors] = useState({});
    const [likeText, setLikeText] = useState("");


    const [inputs, setInputs] = useState({
        firstname: "John",
        lastname: "Smith",
        likes: {}
    });




    function handleChange(e) {
        const { name, type, value, checked } = e.target;

        if (type === "checkbox") {
            setInputs(prev => ({
                ...prev,
                likes: {
                    ...prev.likes,
                    [name]: checked
                }
            }));
        } else {
            setInputs(prev => ({
                ...prev,
                [name]: value
            }));
        }
    }
    function handleSubmit(e) {
        e.preventDefault();

        const newErrors = {};
        if (!inputs.firstname.trim()) newErrors.firstname = "First name is required";
        if (!inputs.lastname.trim()) newErrors.lastname = "Last name is required";

        if (Object.keys(newErrors).length) {
            setErrors(newErrors);
            return;
        }

        const likedCrew = crew
            .filter(member => inputs.likes[member.id])
            .map(member => member.name);

        const likeString =
            likedCrew.length > 0 ? likedCrew.join(" and ") : "no one";

        setLikeText(
            `${inputs.firstname} ${inputs.lastname} likes ${likeString}`
        );

        setIsOpen(true);

    }

    useEffect(() => {
        if (!crew) return;

        const likes = {};
        crew.forEach(member => {
            likes[member.id] = false;
        });

        setInputs(prev => ({
            ...prev,
            likes
        }));
    }, [crew]);

    return (
        <>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Enter your name:
                        <input
                            type="text"
                            name="firstname"
                            value={inputs.firstname}
                            onChange={handleChange}
                        />
                    </label>
                    {errors.firstname && <span className="error">{errors.firstname}</span>}
                </div>
                <div>
                    <label>And last name:
                        <input
                            type="text"
                            name="lastname"
                            value={inputs.lastname}
                            onChange={handleChange}
                        />
                    </label>
                    {errors.lastname && <span className="error">{errors.lastname}</span>}
                </div>

                <p>Who do you like:</p>
                <ul>
                    {crew.map(member => (
                        <li key={member.id}>
                            <label>
                                <input
                                    type="checkbox"
                                    name={member.id}
                                    checked={inputs.likes[member.id] || false}
                                    onChange={handleChange}
                                />
                                {member.name}
                            </label>
                        </li>
                    ))}
                </ul>

                <input type="submit" className="button button-primary button-submit" />

            </form>

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <h2>Like Info</h2>
                <p>{likeText}</p>
            </Modal>

        </>
    )
}

export default MyForm;