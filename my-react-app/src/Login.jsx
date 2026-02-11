import { useForm } from "react-hook-form";
import "./App.css";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "./AuthContext";

function Login() {
    const { login } = useAuth();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();
    const navigate = useNavigate();
    const onSubmit = async (data) => {
        try {
            const res = await fetch("http://localhost:5001/api/login", {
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
            // Store session
            login(result.user);
            console.log("Login successful");
            navigate("/");

        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <>
            <h2>Sign in</h2>
            <form className="App" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <input
                        type="email"
                        {...register("email", { required: true })}
                        placeholder="Email"
                    />
                </div>
                {errors.email && <span style={{ color: "red" }}>*Email* is mandatory</span>}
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
            <p>Don't have an account?</p>
            <NavLink to="/register"> Create an account</NavLink>
        </>
    );
}

export default Login;