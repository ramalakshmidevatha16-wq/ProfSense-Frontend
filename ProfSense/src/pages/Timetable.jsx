import { useEffect, useState, useMemo } from "react";

const Timetable = () => {
    const [data, setData] = useState([]);
    const [selectedDay, setSelectedDay] = useState("Wednesday");
    const [selectedSection, setSelectedSection] = useState("4A");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost/Profsense-backend/api/get_timetable.php")
            .then((res) => res.json())
            .then((res) => {
                if (res.success) {
                    setData(res.timetable);
                }
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const sections = ["2A", "2B", "3A", "3B", "4A", "4B"];

    const timeSlots = [
        { start: "09:30:00", end: "10:20:00" },
        { start: "10:20:00", end: "11:10:00" },
        { start: "11:10:00", end: "12:00:00" },
        { start: "12:00:00", end: "12:50:00" },
        { start: "13:50:00", end: "14:40:00" },
        { start: "14:40:00", end: "15:30:00" },
        { start: "15:30:00", end: "16:20:00" },
    ];

    const filteredData = useMemo(() => {
        return data.filter(
            (item) =>
                item.day === selectedDay &&
                item.section === selectedSection
        );
    }, [data, selectedDay, selectedSection]);

    const getEntry = (slot) => {
        return filteredData.find((d) => d.start_time === slot.start);
    };

    return (
        <div className="min-h-screen bg-[#fff7f0] pt-32 px-6 pb-10">

            {/* TOP CARD */}
            <div className="bg-[#ffe8d6] rounded-3xl p-6 shadow-md mb-8 border border-orange-100">

                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    📅 Class Timetable
                </h1>

                <p className="text-gray-600 mb-6">
                    Manage daily class schedules neatly
                </p>

                {/* FILTERS */}
                <div className="flex flex-wrap gap-6">

                    {/* SECTION */}
                    <div>
                        <label className="block text-sm font-medium text-gray-800 mb-2">
                            Section
                        </label>

                        <select
                            value={selectedSection}
                            onChange={(e) => setSelectedSection(e.target.value)}
                            className="bg-white border border-orange-200 rounded-xl px-4 py-3 min-w-[150px] shadow-sm outline-none focus:ring-2 focus:ring-orange-300"
                        >
                            {sections.map((s) => (
                                <option key={s} value={s}>
                                    {s}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* DAY */}
                    <div>
                        <label className="block text-sm font-medium text-gray-800 mb-2">
                            Day
                        </label>

                        <select
                            value={selectedDay}
                            onChange={(e) => setSelectedDay(e.target.value)}
                            className="bg-white border border-orange-200 rounded-xl px-4 py-3 min-w-[180px] shadow-sm outline-none focus:ring-2 focus:ring-orange-300"
                        >
                            {days.map((d) => (
                                <option key={d} value={d}>
                                    {d}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>
            </div>

            {/* TABLE CARD */}
            <div className="bg-white rounded-3xl shadow-md border border-orange-100 overflow-hidden">

                <div className="flex justify-between items-center px-6 py-5 bg-[#fff4ea] border-b border-orange-100">

                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            {selectedSection} Timetable
                        </h2>

                        <p className="text-gray-500 mt-1">
                            {selectedDay}
                        </p>
                    </div>

                    <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-xl font-semibold text-sm">
                        Total Periods: {timeSlots.length}
                    </div>
                </div>

                {loading ? (
                    <div className="p-10 text-center">Loading timetable...</div>
                ) : (
                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead className="bg-[#fff4ea]">

                                <tr>

                                    <th className="text-left px-6 py-4 text-gray-700 font-semibold">
                                        Time
                                    </th>

                                    <th className="text-left px-6 py-4 text-gray-700 font-semibold">
                                        Subject
                                    </th>

                                    <th className="text-left px-6 py-4 text-gray-700 font-semibold">
                                        Faculty
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {timeSlots.map((slot, index) => {
                                    const entry = getEntry(slot);

                                    return (
                                        <tr
                                            key={index}
                                            className="border-t border-orange-50 hover:bg-orange-50 transition"
                                        >

                                            <td className="px-6 py-5">
                                                <div className="font-semibold text-gray-800">
                                                    {slot.start}
                                                </div>

                                                <div className="text-sm text-gray-400">
                                                    {slot.end}
                                                </div>
                                            </td>

                                            <td className="px-6 py-5">
                                                {entry ? (
                                                    <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold">
                                                        {entry.subject}
                                                    </span>
                                                ) : (
                                                    <span className="bg-gray-100 text-gray-500 px-4 py-2 rounded-full text-sm">
                                                        Free
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-6 py-5 text-gray-700 font-medium">
                                                {entry?.name || "—"}
                                            </td>

                                        </tr>
                                    );
                                })}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

        </div>
    );
};

export default Timetable;