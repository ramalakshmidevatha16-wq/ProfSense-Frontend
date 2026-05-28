import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsAuthenticated }) => {
    const [empId, setEmpId] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const payload = {
                EmpId: empId,
                Password: password,
            };

            const res = await fetch(
                "http://localhost/Profsense-backend/api/login.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const text = await res.text();
            const data = JSON.parse(text);

            if (data.success) {
                alert("Login successful!");

                setIsAuthenticated &&
                    setIsAuthenticated(true);

                if (empId.toLowerCase() === "admin") {
                    sessionStorage.setItem(
                        "user",
                        JSON.stringify(data.user)
                    );
                } else {
                    if (rememberMe) {
                        localStorage.setItem(
                            "user",
                            JSON.stringify(data.user)
                        );
                    } else {
                        sessionStorage.setItem(
                            "user",
                            JSON.stringify(data.user)
                        );
                    }
                }

                navigate("/dashboard");
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("Login failed");
        }
    };

    return (
        <div className="min-h-screen bg-[#fff7f0] flex items-center justify-center px-4 py-10">

            <div
                className="
                    w-full
                    max-w-5xl
                    bg-white
                    rounded-[32px]
                    overflow-hidden
                    border
                    border-orange-100
                    shadow-sm
                    grid
                    md:grid-cols-2
                "
            >

                {/* LEFT SIDE */}
                <div
                    className="
                        hidden
                        md:flex
                        flex-col
                        justify-center
                        items-center
                        bg-[#fff4ea]
                        p-10
                        border-r
                        border-orange-100
                    "
                >

                    <img
                        src="/ProfClogo2.jpeg"
                        alt="Logo"
                        className="
                            w-40
                            h-40
                            object-contain
                            mb-8
                        "
                    />

                    <h1
                        className="
                            text-4xl
                            font-bold
                            text-gray-800
                            text-center
                        "
                    >
                        Welcome to
                        <span className="text-orange-600">
                            {" "}Profsense
                        </span>
                    </h1>

                    <p
                        className="
                            text-gray-500
                            text-center
                            mt-4
                            leading-relaxed
                            max-w-sm
                        "
                    >
                        Faculty Management & Availability
                        Tracking System
                    </p>

                </div>

                {/* RIGHT SIDE */}
                <div className="p-8 md:p-12">

                    {/* HEADER */}
                    <div className="mb-8">

                        <div
                            className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-orange-100
                                flex
                                items-center
                                justify-center
                                text-2xl
                                mb-5
                            "
                        >
                            🔐
                        </div>

                        <h2
                            className="
                                text-4xl
                                font-bold
                                text-gray-800
                            "
                        >
                            Welcome Back
                        </h2>

                        <p
                            className="
                                text-gray-500
                                mt-2
                                text-base
                            "
                        >
                            Login to continue to your dashboard
                        </p>

                    </div>

                    {/* FORM */}
                    <form
                        onSubmit={handleLogin}
                        className="space-y-5"
                    >

                        {/* EMPLOYEE ID */}
                        <div>

                            <label
                                className="
                                    block
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                    mb-2
                                "
                            >
                                Employee ID
                            </label>

                            <input
                                type="text"
                                placeholder="Enter employee ID"
                                value={empId}
                                onChange={(e) =>
                                    setEmpId(e.target.value)
                                }
                                className="
                                    w-full
                                    px-5
                                    py-4
                                    rounded-2xl
                                    border
                                    border-orange-200
                                    bg-[#fffaf5]
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-orange-300
                                "
                                required
                            />

                        </div>

                        {/* PASSWORD */}
                        <div>

                            <label
                                className="
                                    block
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                    mb-2
                                "
                            >
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                className="
                                    w-full
                                    px-5
                                    py-4
                                    rounded-2xl
                                    border
                                    border-orange-200
                                    bg-[#fffaf5]
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-orange-300
                                "
                                required
                            />

                        </div>

                        {/* REMEMBER ME */}
                        {empId.toLowerCase() !== "admin" && (
                            <div className="flex items-center gap-3">

                                <input
                                    type="checkbox"
                                    id="rememberMe"
                                    checked={rememberMe}
                                    onChange={(e) =>
                                        setRememberMe(
                                            e.target.checked
                                        )
                                    }
                                    className="
                                        w-4
                                        h-4
                                        accent-orange-500
                                    "
                                />

                                <label
                                    htmlFor="rememberMe"
                                    className="
                                        text-sm
                                        text-gray-600
                                    "
                                >
                                    Remember Me
                                </label>

                            </div>
                        )}

                        {/* BUTTON */}
                        <button
                            type="submit"
                            className="
                                w-full
                                py-4
                                rounded-2xl
                                bg-orange-500
                                hover:bg-orange-600
                                text-white
                                font-semibold
                                text-lg
                                transition
                                shadow-sm
                            "
                        >
                            Login
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
};

export default Login;