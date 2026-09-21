import { useState, useEffect } from "react";
import { getStoredUser } from "../helpers/storage";

const UpdateStatus = () => {
const today = new Date()
    .toISOString()
    .split("T")[0];

const maxDate = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
)
    .toISOString()
    .split("T")[0];
    const user = getStoredUser();
    if (
    !user ||
    user.role === "student"
) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <h1 className="text-2xl font-bold text-red-500">
                Access Denied
            </h1>
        </div>
    );
}

    const [status, setStatus] = useState("");

    const [availableFrom, setAvailableFrom] = useState("");
    const [availableTo, setAvailableTo] = useState("");

    // NEW DATE FIELDS
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const [facultyList, setFacultyList] = useState([]);
    const [selectedFaculty, setSelectedFaculty] = useState("");

    const [resetLoading, setResetLoading] = useState(false);
    const [resetMessage, setResetMessage] = useState("");

    useEffect(() => {

        if (user && user.emp_id.toLowerCase() === "admin") {

            fetch("http://localhost/Profsense-backend/api/get_faculty.php")
                .then((res) => res.json())
                .then((data) => {

                    if (data.success) {
                        setFacultyList(data.faculty);
                    }

                })
                .catch((error) =>
                    console.error(
                        "Error fetching faculty list:",
                        error
                    )
                );

        }

    }, [user]);

    // TIME OPTIONS
    const hourOptions = [
    { value: "", label: "--", order: 0 },

    { value: "09:00:00", label: "09:00 AM", order: 1 },
    { value: "10:00:00", label: "10:00 AM", order: 2 },
    { value: "11:00:00", label: "11:00 AM", order: 3 },
    { value: "12:00:00", label: "12:00 PM", order: 4 },

    { value: "13:00:00", label: "01:00 PM", order: 5 },
    { value: "14:00:00", label: "02:00 PM", order: 6 },
    { value: "15:00:00", label: "03:00 PM", order: 7 },
    { value: "16:00:00", label: "04:00 PM", order: 8 },
];

    // FROM TIME CHANGE
    const handleFromChange = (e) => {

        const newFrom = e.target.value;

        setAvailableFrom(newFrom);

        if (availableTo) {

            const fromObj = hourOptions.find(
                (hour) => hour.value === newFrom
            );

            const toObj = hourOptions.find(
                (hour) => hour.value === availableTo
            );

            if (
                fromObj &&
                toObj &&
                toObj.order <= fromObj.order
            ) {

                setAvailableTo("");

            }

        }

    };

    // SUBMIT
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!user) {

            alert("You are not logged in!");
            return;

        }

        let targetUserId = user.id;

        // ADMIN CAN SELECT FACULTY
        if (
            user.emp_id.toLowerCase() === "admin"
        ) {

            if (!selectedFaculty) {

                alert("Please select faculty");
                return;

            }

            targetUserId = selectedFaculty;

        }

        // VALIDATION
        if (!fromDate || !toDate) {

            alert("Please select dates");
            return;

        }
        if (fromDate > toDate) {

    alert(
        "To Date must be greater than or equal to From Date"
    );

    return;

}

        // ON LEAVE -> NO TIME REQUIRED
        if (
            status !== "On Leave" &&
            (!availableFrom || !availableTo)
        ) {

            alert("Please select timings");
            return;

        }

        const payload = {
            userId: targetUserId,
            status,
            availableFrom,
            availableTo,
            fromDate,
            toDate,
        };

        try {

            const res = await fetch(
                "http://localhost/Profsense-backend/api/update_status.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const data = await res.json();

            if (data.success) {

                alert("Status updated successfully");

                // RESET FORM
                setStatus("");
                setAvailableFrom("");
                setAvailableTo("");
                setFromDate("");
                setToDate("");

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.error(error);
            alert("Failed to update status");

        }

    };

    // RESET STATUS
    const handleReset = async () => {

        setResetLoading(true);

        try {

            const res = await fetch(
                "http://localhost/Profsense-backend/api/reset_status.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await res.json();

            if (data.success) {

                setResetMessage(
                    "Statuses reset successfully"
                );

            } else {

                setResetMessage(data.message);

            }

        } catch (error) {

            console.error(error);

            setResetMessage(
                "Error resetting statuses"
            );

        }

        setResetLoading(false);

    };

    return (

        <div className="min-h-screen bg-[#fff7f0] px-4 pt-28 pb-10 overflow-y-auto">

            <div className="max-w-5xl mx-auto">

                {/* TOP HEADER */}
                <div
                    className="
                        bg-[#ffe8d6]
                        rounded-3xl
                        p-6
                        shadow-sm
                        border
                        border-orange-100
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
                        Update Your Status
                    </h1>

                    <p
                        className="
                            text-gray-600
                            mt-2
                        "
                    >
                        Manage faculty availability easily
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

                        {/* LEFT IMAGE */}
                        <div
                            className="
                                hidden
                                md:flex
                                items-center
                                justify-center
                                bg-[#fff4ea]
                                p-8
                            "
                        >

                            <img
                                src="/AUlogo.png"
                                alt="Illustration"
                                className="w-72 object-contain"
                            />

                        </div>

                        {/* RIGHT FORM */}
                        <div className="p-8">

                            {/* ADMIN FACULTY SELECT */}
                            {user &&
                                user.emp_id.toLowerCase() === "admin" && (

                                    <div className="mb-5">

                                        <label
                                            className="
                                                block
                                                text-sm
                                                font-semibold
                                                text-orange-700
                                                mb-2
                                            "
                                        >
                                            Select Faculty
                                        </label>

                                        <select
                                            value={selectedFaculty}
                                            onChange={(e) =>
                                                setSelectedFaculty(
                                                    e.target.value
                                                )
                                            }
                                            className="
                                                w-full
                                                bg-[#fffaf5]
                                                border
                                                border-orange-200
                                                rounded-2xl
                                                px-4
                                                py-3
                                                outline-none
                                                focus:ring-2
                                                focus:ring-orange-300
                                            "
                                        >

                                            <option value="">
                                                Select Faculty
                                            </option>

                                            {facultyList.map((faculty) => (

                                                <option
                                                    key={faculty.id}
                                                    value={faculty.id}
                                                >
                                                    {faculty.name}
                                                </option>

                                            ))}

                                        </select>

                                    </div>

                                )}

                            {/* FORM */}
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >

                                {/* STATUS */}
                                <div>

                                    <label
                                        className="
                                            block
                                            text-sm
                                            font-semibold
                                            text-orange-700
                                            mb-2
                                        "
                                    >
                                        Select Status
                                    </label>

                                    <select
                                        value={status}
                                        onChange={(e) =>
                                            setStatus(
                                                e.target.value
                                            )
                                        }
                                        className="
                                            w-full
                                            bg-[#fffaf5]
                                            border
                                            border-orange-200
                                            rounded-2xl
                                            px-4
                                            py-3
                                            outline-none
                                            focus:ring-2
                                            focus:ring-orange-300
                                        "
                                        required
                                    >

                                        <option value="">
                                            Select Status
                                        </option>

                                        <option value="Busy">
                                           Busy
                                        </option>
 <option value="In Meeting">
                                           In Meeting
                                        </option>

                                        <option value="On Invigilation Duty">
                                            On Invigilation Duty
                                        </option>

                                        <option value="On Leave">
                                            On Leave
                                        </option>

                                    </select>

                                </div>

                                {/* DATE SECTION */}
                                <div className="grid grid-cols-2 gap-4">

                                    {/* FROM DATE */}
                                    <div>

                                        <label
                                            className="
                                                block
                                                text-sm
                                                font-semibold
                                                text-orange-700
                                                mb-2
                                            "
                                        >
                                            From Date
                                        </label>

                                        <input
    type="date"
    min={today}
    max={maxDate}
    value={fromDate}
    onChange={(e) => {

        const selectedDate =
            new Date(e.target.value);

        if (selectedDate.getDay() === 0) {

            alert(
                "Sundays are not allowed"
            );

            setFromDate("");

            return;
        }

        setFromDate(
            e.target.value
        );
        setToDate(""); // Reset toDate when fromDate changes

    }}

                                            className="
                                                w-full
                                                bg-[#fffaf5]
                                                border
                                                border-orange-200
                                                rounded-2xl
                                                px-4
                                                py-3
                                                outline-none
                                                focus:ring-2
                                                focus:ring-orange-300
                                            "
                                        />

                                    </div>

                                    {/* TO DATE */}
                                    <div>

                                        <label
                                            className="
                                                block
                                                text-sm
                                                font-semibold
                                                text-orange-700
                                                mb-2
                                            "
                                        >
                                            To Date
                                        </label>

                                        <input
    type="date"
    min={fromDate || today}
    max={maxDate}
    value={toDate}
    onChange={(e) => {

        const selectedDate =
            new Date(e.target.value);

        if (selectedDate.getDay() === 0) {

            alert(
                "Sundays are not allowed"
            );

            setToDate("");

            return;
        }

        setToDate(
            e.target.value
        );

    }}

                                            className="
                                                w-full
                                                bg-[#fffaf5]
                                                border
                                                border-orange-200
                                                rounded-2xl
                                                px-4
                                                py-3
                                                outline-none
                                                focus:ring-2
                                                focus:ring-orange-300
                                            "
                                        />

                                    </div>

                                </div>

                                {/* TIME SECTION */}
                                {status !== "On Leave" && (

                                    <div className="grid grid-cols-2 gap-4">

                                        {/* FROM */}
                                        <div>

                                            <label
                                                className="
                                                    block
                                                    text-sm
                                                    font-semibold
                                                    text-orange-700
                                                    mb-2
                                                "
                                            >
                                                Unavailable From
                                            </label>

                                            <select
                                                value={availableFrom}
                                                onChange={
                                                    handleFromChange
                                                }
                                                className="
                                                    w-full
                                                    bg-[#fffaf5]
                                                    border
                                                    border-orange-200
                                                    rounded-2xl
                                                    px-4
                                                    py-3
                                                    outline-none
                                                    focus:ring-2
                                                    focus:ring-orange-300
                                                "
                                            >

                                                {hourOptions.map(
                                                    (
                                                        option,
                                                        idx
                                                    ) => (

                                                        <option
                                                            key={idx}
                                                            value={
                                                                option.value
                                                            }
                                                        >
                                                            {
                                                                option.label
                                                            }
                                                        </option>

                                                    )
                                                )}

                                            </select>

                                        </div>

                                        {/* TO */}
                                        <div>

                                            <label
                                                className="
                                                    block
                                                    text-sm
                                                    font-semibold
                                                    text-orange-700
                                                    mb-2
                                                "
                                            >
                                                Unvailable To
                                            </label>

                                            <select
                                                value={availableTo}
                                                onChange={(e) =>
                                                    setAvailableTo(
                                                        e.target
                                                            .value
                                                    )
                                                }
                                                className="
                                                    w-full
                                                    bg-[#fffaf5]
                                                    border
                                                    border-orange-200
                                                    rounded-2xl
                                                    px-4
                                                    py-3
                                                    outline-none
                                                    focus:ring-2
                                                    focus:ring-orange-300
                                                "
                                            >

                                                <option value="">
                                                    -- Select --
                                                </option>

                                                {availableFrom
                                                    ? hourOptions
                                                          .filter(
                                                              (
                                                                  hour
                                                              ) =>
                                                                  hour.order >
                                                                  hourOptions.find(
                                                                      (
                                                                          h
                                                                      ) =>
                                                                          h.value ===
                                                                          availableFrom
                                                                  )
                                                                      .order
                                                          )
                                                          .map(
                                                              (
                                                                  option,
                                                                  idx
                                                              ) => (

                                                                  <option
                                                                      key={
                                                                          idx
                                                                      }
                                                                      value={
                                                                          option.value
                                                                      }
                                                                  >
                                                                      {
                                                                          option.label
                                                                      }
                                                                  </option>

                                                              )
                                                          )
                                                    : hourOptions.map(
                                                          (
                                                              option,
                                                              idx
                                                          ) => (

                                                              <option
                                                                  key={
                                                                      idx
                                                                  }
                                                                  value={
                                                                      option.value
                                                                  }
                                                              >
                                                                  {
                                                                      option.label
                                                                  }
                                                              </option>

                                                          )
                                                      )}

                                            </select>

                                        </div>

                                    </div>

                                )}

                                {/* UPDATE BUTTON */}
                                <button
                                    type="submit"
                                    className="
                                        w-full
                                        bg-[#FD752C]
                                        hover:bg-orange-600
                                        text-white
                                        font-semibold
                                        py-3
                                        rounded-2xl
                                        transition
                                        shadow-sm
                                    "
                                >
                                    Update Status
                                </button>

                            </form>

                            {/* RESET SECTION */}
                            {user &&
                                user.emp_id.toLowerCase() === "admin" && (

                                    <div
                                        className="
                                            mt-8
                                            pt-6
                                            border-t
                                            border-orange-100
                                        "
                                    >

                                        <p
                                            className="
                                                text-sm
                                                text-gray-500
                                                mb-4
                                                text-center
                                            "
                                        >
                                            Reset all faculty statuses
                                        </p>

                                        <button
                                            onClick={handleReset}
                                            disabled={resetLoading}
                                            className="
                                                w-full
                                                bg-red-500
                                                hover:bg-red-600
                                                text-white
                                                font-semibold
                                                py-3
                                                rounded-2xl
                                                transition
                                            "
                                        >

                                            {resetLoading
                                                ? "Resetting..."
                                                : "Reset Statuses"}

                                        </button>

                                        {resetMessage && (

                                            <p
                                                className="
                                                    text-center
                                                    text-green-600
                                                    mt-3
                                                    text-sm
                                                "
                                            >
                                                {resetMessage}
                                            </p>

                                        )}

                                    </div>

                                )}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default UpdateStatus;