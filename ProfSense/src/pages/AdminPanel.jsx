import { useState, useEffect } from "react";

const AdminPanel = () => {
    const [users, setUsers] = useState([]);

    const fetchUsers = async () => {
        try {
            const res = await fetch(
                "http://localhost/Profsense-backend/api/get_faculty.php"
            );

            const data = await res.json();

            if (data.success) {
                setUsers(data.faculty);
            } else {
                alert("Failed to load users");
            }
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (userId) => {
        if (
            !window.confirm(
                "Are you sure you want to delete this user?"
            )
        )
            return;

        try {
            const res = await fetch(
                "http://localhost/Profsense-backend/api/delete_user.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ userId }),
                }
            );

            const data = await res.json();

            if (data.success) {
                alert("User deleted successfully");
                fetchUsers();
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error(error);
            alert("Error deleting user");
        }
    };

    const getStatusColor = (status) => {
        const s = status?.toLowerCase();

        if (s === "available")
            return "bg-green-100 text-green-700 border border-green-200";

        if (s === "busy")
            return "bg-red-100 text-red-700 border border-red-200";

        if (s === "in meeting")
            return "bg-yellow-100 text-yellow-700 border border-yellow-200";

        if (s === "on leave")
            return "bg-gray-200 text-gray-700 border border-gray-300";

        if (
            s === "on invigilation duty" ||
            s === "invigilation"
        )
            return "bg-blue-100 text-blue-700 border border-blue-200";

        return "bg-gray-100 text-gray-600 border border-gray-200";
    };

    return (
        <div className="min-h-screen bg-[#fffaf5] pt-28 px-4 pb-10">

            <div className="max-w-7xl mx-auto">

                {/* PAGE HEADER */}
                <div
                    className="
                        bg-white
                        rounded-3xl
                        border
                        border-orange-100
                        shadow-sm
                        p-6
                        mb-6
                    "
                >

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                        <div>

                            <h1
                                className="
                                    text-3xl
                                    md:text-4xl
                                    font-bold
                                    text-gray-800
                                "
                            >
                                Admin Panel
                            </h1>

                            <p
                                className="
                                    text-gray-500
                                    mt-2
                                    text-sm
                                    md:text-base
                                "
                            >
                                Manage faculty records and statuses
                            </p>

                        </div>

                        <div
                            className="
                                bg-[#fff4ea]
                                border
                                border-orange-100
                                px-5
                                py-4
                                rounded-2xl
                                min-w-[180px]
                            "
                        >

                            <p className="text-sm text-gray-500">
                                Total Faculty
                            </p>

                            <h2
                                className="
                                    text-3xl
                                    font-bold
                                    text-[#a85b2b]
                                "
                            >
                                {users.length}
                            </h2>

                        </div>

                    </div>

                </div>

                {/* MAIN TABLE CARD */}
                <div
                    className="
                        bg-white
                        rounded-3xl
                        border
                        border-orange-100
                        shadow-sm
                        overflow-hidden
                    "
                >

                    {/* TOP BAR */}
                    <div
                        className="
                            px-6
                            py-5
                            border-b
                            border-orange-100
                            bg-[#fffaf5]
                        "
                    >

                        <h2
                            className="
                                text-xl
                                font-bold
                                text-gray-800
                            "
                        >
                            Faculty Management
                        </h2>

                    </div>

                    {/* TABLE */}
                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[900px]">

                            <thead className="bg-[#fffaf5]">

                                <tr>

                                    <th className="px-6 py-4 text-left text-gray-500 font-semibold">
                                        #
                                    </th>

                                    <th className="px-6 py-4 text-left text-gray-500 font-semibold">
                                        Employee ID
                                    </th>

                                    <th className="px-6 py-4 text-left text-gray-500 font-semibold">
                                        Faculty
                                    </th>

                                    <th className="px-6 py-4 text-left text-gray-500 font-semibold">
                                        Designation
                                    </th>

                                    <th className="px-6 py-4 text-left text-gray-500 font-semibold">
                                        Status
                                    </th>

                                    <th className="px-6 py-4 text-left text-gray-500 font-semibold">
                                        Action
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {users.map((user, index) => (

                                    <tr
                                        key={user.id}
                                        className="
                                            border-t
                                            border-orange-50
                                            hover:bg-[#fffaf7]
                                            transition
                                        "
                                    >

                                        {/* SERIAL */}
                                        <td className="px-6 py-5 text-gray-400 font-medium">
                                            {index + 1}
                                        </td>

                                        {/* EMPLOYEE ID */}
                                        <td className="px-6 py-5">

                                            <div
                                                className="
                                                    bg-[#fff4ea]
                                                    inline-flex
                                                    px-4
                                                    py-2
                                                    rounded-xl
                                                    text-[#a85b2b]
                                                    font-semibold
                                                    text-sm
                                                "
                                            >
                                                {user.emp_id}
                                            </div>

                                        </td>

                                        {/* NAME */}
                                        <td className="px-6 py-5">

                                            <div className="flex items-center gap-4">

                                                <div
                                                    className="
                                                        w-12
                                                        h-12
                                                        rounded-2xl
                                                        bg-[#ffe8d6]
                                                        flex
                                                        items-center
                                                        justify-center
                                                        text-[#a85b2b]
                                                        font-bold
                                                        text-lg
                                                    "
                                                >
                                                    {user.name?.charAt(0)}
                                                </div>

                                                <div>

                                                    <p
                                                        className="
                                                            font-semibold
                                                            text-gray-800
                                                        "
                                                    >
                                                        {user.name}
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        {/* DESIGNATION */}
                                        <td className="px-6 py-5">

                                            <span
                                                className="
                                                    bg-gray-100
                                                    text-gray-600
                                                    px-4
                                                    py-2
                                                    rounded-xl
                                                    text-sm
                                                    font-medium
                                                "
                                            >
                                                {user.designation}
                                            </span>

                                        </td>

                                        {/* STATUS */}
                                        <td className="px-6 py-5">

                                            <span
                                                className={`
                                                    px-4
                                                    py-2
                                                    rounded-full
                                                    text-sm
                                                    font-semibold
                                                    ${getStatusColor(
                                                        user.status
                                                    )}
                                                `}
                                            >
                                                {user.status || "Not Updated"}
                                            </span>

                                        </td>

                                        {/* DELETE BUTTON */}
                                        <td className="px-6 py-5">

                                            <button
                                                onClick={() =>
                                                    handleDelete(user.id)
                                                }
                                                className="
                                                    bg-red-500
                                                    hover:bg-red-600
                                                    text-white
                                                    px-5
                                                    py-2.5
                                                    rounded-xl
                                                    text-sm
                                                    font-semibold
                                                    transition
                                                    shadow-sm
                                                "
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                                {users.length === 0 && (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            className="
                                                text-center
                                                py-16
                                                text-gray-500
                                            "
                                        >
                                            No faculty records found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default AdminPanel;