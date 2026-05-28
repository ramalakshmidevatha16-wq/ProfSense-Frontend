import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const [empId, setEmpId] = useState("");
    const [name, setName] = useState("");
    const [designation, setDesignation] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const res = await fetch(
                "http://localhost/Profsense-backend/api/register.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        EmpId: empId,
                        Name: name,
                        Designation: designation,
                        Password: password,
                    }),
                }
            );

            const data = await res.json();

            if (data.success) {
                alert("Register successful!");

                setEmpId("");
                setName("");
                setDesignation("");
                setPassword("");
                setConfirmPassword("");
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("Signup error:", error);
            alert("Register failed.");
        }
    };

    return (
        <div className="min-h-screen bg-[#fff7f0] pt-28 px-4 pb-10">

            <div className="max-w-5xl mx-auto">

                {/* TOP HEADER */}
                <div
                    className="
                        bg-[#ffe8d6]
                        rounded-3xl
                        p-6
                        border
                        border-orange-100
                        shadow-sm
                        mb-6
                    "
                >

                    <h1
                        className="
                            text-3xl
                            font-bold
                            text-gray-900
                        "
                    >
                        Create an Account
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Register new faculty members into Profsense
                    </p>

                </div>

                {/* MAIN CARD */}
                <div
                    className="
                        bg-white
                        rounded-3xl
                        shadow-sm
                        border
                        border-orange-100
                        overflow-hidden
                    "
                >

                    <div className="grid md:grid-cols-2">

                        {/* LEFT SIDE */}
                        <div
                            className="
                                hidden
                                md:flex
                                flex-col
                                items-center
                                justify-center
                                bg-[#fff4ea]
                                p-10
                            "
                        >

                            <img
                                src="/ProfClogo2.jpeg"
                                alt="Signup"
                                className="
                                    w-64
                                    h-64
                                    object-contain
                                    mb-6
                                "
                            />

                            <h2
                                className="
                                    text-2xl
                                    font-bold
                                    text-gray-900
                                    text-center
                                "
                            >
                                Faculty Registration
                            </h2>

                            <p
                                className="
                                    text-gray-600
                                    text-center
                                    mt-3
                                    leading-relaxed
                                "
                            >
                                Add new faculty members and manage
                                institutional staff efficiently.
                            </p>

                        </div>

                        {/* RIGHT SIDE FORM */}
                        <div className="p-8 md:p-10">

                            <h2
                                className="
                                    text-3xl
                                    font-bold
                                    text-gray-800
                                    mb-2
                                "
                            >
                                Register Faculty
                            </h2>

                            <p className="text-gray-500 mb-8">
                                Enter faculty details below
                            </p>

                            <form onSubmit={handleSignup} className="space-y-5">

                                {/* EMP ID */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Employee ID
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter employee ID"
                                        value={empId}
                                        onChange={(e) => setEmpId(e.target.value)}
                                        className="w-full bg-[#fffaf5] border border-orange-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300"
                                        required
                                    />
                                </div>

                                {/* NAME */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Faculty Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter faculty name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full bg-[#fffaf5] border border-orange-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300"
                                        required
                                    />
                                </div>

                                {/* DESIGNATION */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Designation
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter designation"
                                        value={designation}
                                        onChange={(e) => setDesignation(e.target.value)}
                                        className="w-full bg-[#fffaf5] border border-orange-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300"
                                        required
                                    />
                                </div>

                                {/* PASSWORD */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Enter password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-[#fffaf5] border border-orange-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300"
                                        required
                                    />
                                </div>

                                {/* CONFIRM PASSWORD */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Confirm password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full bg-[#fffaf5] border border-orange-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300"
                                        required
                                    />
                                </div>

                                {/* BUTTON */}
                                <button
                                    type="submit"
                                    className="w-full bg-[#FD752C] hover:bg-orange-600 text-white font-semibold py-3 rounded-2xl transition shadow-sm mt-3"
                                >
                                    Register Faculty
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Signup;