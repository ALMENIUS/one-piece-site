import { useForm } from "react-hook-form";
import "./App.css";
import { useNavigate, NavLink } from "react-router-dom";

function Register() {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();
    const navigate = useNavigate();
    const onSubmit = async (data) => {
        try {
            const res = await fetch("http://localhost:5001/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await res.json();

            if (!res.ok) {
                alert(result.message);
                return;
            }

            alert("Registration successful");
            navigate("/login");

        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <>
            <h2>Create an Account</h2>
            <form className="App" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <input
                        type="text"
                        {...register("name", { required: true })}
                        placeholder="Name"
                    />
                </div>
                {errors.name && <span style={{ color: "red" }}>*Name* is mandatory</span>}
                <div>
                    <input
                        type="email"
                        {...register("email", {
                            required: "email is mandatory",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Invalid email format"
                            }
                        })}
                        placeholder="Email"
                    />
                </div>
                {errors.email && <span style={{ color: "red" }}>{errors.email.message}</span>}
                <div>
                    <input
                        type="password"
                        {...register("password", { required: true })}
                        placeholder="Password"
                    />
                </div>
                {errors.password && <span style={{ color: "red" }}>*Password* is mandatory</span>}
                <div>
                    <input type="submit" className="button button-primary button-submit" />
                </div>
            </form>
            <p>Already have an account?</p>
            <NavLink to="/login"> Login</NavLink>
        </>
    );
}

export default Register;