import { useEffect, useState } from "react";

const BookedAppointments = () => {

    const [appointments, setAppointments] = useState([]);

    const user =
        JSON.parse(localStorage.getItem("user"))
        ||
        JSON.parse(sessionStorage.getItem("user"));

    useEffect(() => {

        fetch(
            "http://localhost/Profsense-backend/api/get_appointments.php"
        )
            .then((res) => res.json())
            .then((data) => {

                if (data.success) {

                  let mine = [];

if (user.role === "student") {

    mine = data.appointments.filter(
        (a) => Number(a.student_id) === Number(user.id)
    );

} else {

    mine = data.appointments.filter(
        (a) => Number(a.booked_by) === Number(user.id)
    );

}

setAppointments(mine);

                }

            })
            .catch(console.error);

    }, []);
    const cancelAppointment = async (id) => {

    const res = await fetch(
        "http://localhost/Profsense-backend/api/cancel_appointment.php",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id }),
        }
    );

    const data = await res.json();

    alert(data.message);

setAppointments(
    appointments.map((a) =>
        a.id === id
            ? {
                  ...a,
                  status: "Cancelled",
              }
            : a
    )
);
};

    return (

        <div className="min-h-screen bg-[#fffaf5] pt-32 px-6">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold mb-6">
                    Appointments I Booked
                </h1>

                {appointments.length === 0 ? (

                    <div className="
    bg-white
    border
    border-gray-100
    rounded-3xl
    p-6
    shadow-sm
    hover:shadow-md
    transition
">
                        No appointments found
                    </div>

                ) : (

                    <div className="grid gap-6">

                        {appointments.map((a) => (

                <div
    key={a.id}
    className="
        bg-white
        border
        border-orange-100
        rounded-3xl
        p-6
        shadow-sm
        hover:shadow-md
        transition
    "
>

                    <div className="flex justify-between items-start">

    <div className="flex gap-4">

        <div
            className="
                w-12
                h-12
                rounded-full
                bg-orange-100
                flex
                items-center
                justify-center
                text-xl
            "
        >
            👤
        </div>

        <div>

            <h2 className="font-bold text-slate-800">
                {a.faculty_name}
            </h2>

            <p className="text-gray-500 text-sm">
                {a.designation}
            </p>

        </div>

    </div>

    <span
        className={`px-3 py-1 rounded-full text-xs font-semibold

        ${
            a.status === "Approved"
                ? "bg-green-100 text-green-700"
                : a.status === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : a.status === "Rejected"
                ? "bg-red-100 text-red-700"
                : a.status === "Cancelled"
                ? "bg-gray-100 text-gray-700"
                : "bg-blue-100 text-blue-700"
        }`}
    >
        {a.status}
    </span>

</div>
{
    a.status === "Reschedule Requested"
    &&
    a.reschedule_reason
    && (

        <div
            className="
                mt-4
                bg-yellow-50
                border
                border-yellow-200
                rounded-xl
                p-4
            "
        >

            <p
                className="
                    text-sm
                    font-semibold
                    text-yellow-700
                "
            >
                Reschedule Reason
            </p>

            <p className="mt-1 text-gray-700">
                {a.reschedule_reason}
            </p>

        </div>

    )
}
<div className="mt-4 bg-slate-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
        Description
    </p>

    <p className="font-medium">
        {a.description}
    </p>
</div>
<div className="grid grid-cols-3 gap-6 mt-5">

    <div>

        <p className="text-xs text-gray-400">
            Date
        </p>

        <p className="font-medium">
            {a.appointment_date}
        </p>

    </div>

    <div>

        <p className="text-xs text-gray-400">
            Time
        </p>

        <p className="font-medium">
            {new Date(
                `1970-01-01T${a.start_time}`
            ).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
            })}
        </p>

    </div>

    <div>

        <p className="text-xs text-gray-400">
            Duration
        </p>

        <p className="font-medium">
            {a.duration} mins
        </p>

    </div>

    <div>

        

    </div>

</div>

 {(
    a.status === "Pending" ||
    a.status === "Approved"
) && (

    <div className="flex justify-end mt-6">

        <button
            onClick={() =>
                cancelAppointment(a.id)
            }
            className="
                bg-red-500
                hover:bg-red-600
                text-white
                px-5
                py-2
                rounded-xl
                transition
            "
        >
            Cancel Appointment
        </button>

    </div>

)}

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );

};

export default BookedAppointments;