import { useNavigate } from "react-router-dom";

const FacultyDashboard = () => {

    const navigate = useNavigate();

    const user =
        JSON.parse(localStorage.getItem("user"))
        ||
        JSON.parse(sessionStorage.getItem("user"));

    return (

        <div className="min-h-screen bg-[#fff7f0] pt-28 px-6 pb-10">

            {/* HEADER */}

            <div className="max-w-7xl mx-auto">

                <div className="bg-white rounded-3xl shadow-md border border-orange-100 p-8 mb-8">

                    <h1 className="text-4xl font-bold text-gray-800">
                        Faculty Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Welcome,
                        {" "}
                        {user?.name}
                    </p>

                    <p className="text-orange-600 font-medium mt-1">
                        {user?.designation}
                        {" • "}
                        {user?.department}
                    </p>

                </div>

                {/* CARDS */}

                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-3
                        gap-6
                    "
                >

                    {/* APPOINTMENTS I BOOKED */}

                    <div
                        onClick={() =>
                            navigate("/appointments-booked")
                        }
                        className="
                            bg-white
                            rounded-3xl
                            p-8
                            shadow-md
                            border
                            border-orange-100
                            cursor-pointer
                            hover:shadow-lg
                            transition
                        "
                    >

                        <h2 className="text-2xl font-bold text-gray-800">
                            📅 Appointments I Booked
                        </h2>

                        <p className="text-gray-500 mt-3">
                            View appointments booked by you
                        </p>

                    </div>

                    {/* APPOINTMENTS FOR ME */}

                    <div
                        onClick={() =>
                            navigate("/appointments-for-me")
                        }
                        className="
                            bg-white
                            rounded-3xl
                            p-8
                            shadow-md
                            border
                            border-orange-100
                            cursor-pointer
                            hover:shadow-lg
                            transition
                        "
                    >

                        <h2 className="text-2xl font-bold text-gray-800">
                            👨‍🏫 Appointments For Me
                        </h2>

                        <p className="text-gray-500 mt-3">
                            View appointments booked for you
                        </p>

                    </div>

                    {/* TIMETABLE */}

                    <div
                        onClick={() =>
                            navigate("/timetable")
                        }
                        className="
                            bg-white
                            rounded-3xl
                            p-8
                            shadow-md
                            border
                            border-orange-100
                            cursor-pointer
                            hover:shadow-lg
                            transition
                        "
                    >

                        <h2 className="text-2xl font-bold text-gray-800">
                            📖 My Timetable
                        </h2>

                        <p className="text-gray-500 mt-3">
                            View your timetable
                        </p>

                    </div>

                    {/* UPDATE STATUS */}

                    <div
                        onClick={() =>
                            navigate("/update-status")
                        }
                        className="
                            bg-white
                            rounded-3xl
                            p-8
                            shadow-md
                            border
                            border-orange-100
                            cursor-pointer
                            hover:shadow-lg
                            transition
                        "
                    >

                        <h2 className="text-2xl font-bold text-gray-800">
                            🟢 Update Status
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Update availability status
                        </p>

                    </div>

                    {/* PROFILE */}

                    <div
                        onClick={() =>
                            navigate("/profile")
                        }
                        className="
                            bg-white
                            rounded-3xl
                            p-8
                            shadow-md
                            border
                            border-orange-100
                            cursor-pointer
                            hover:shadow-lg
                            transition
                        "
                    >

                        <h2 className="text-2xl font-bold text-gray-800">
                            👤 Profile
                        </h2>

                        <p className="text-gray-500 mt-3">
                            View your profile
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default FacultyDashboard;