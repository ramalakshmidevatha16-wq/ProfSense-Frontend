import React from "react";
import Notifications from "./pages/Notifications";
import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadTimetable from "./pages/UploadTimetable";
import AdminPanel from "./pages/AdminPanel";
import BookAppointment from "./pages/BookAppointment";
import BookedAppointments from "./pages/BookedAppointments";
import Profile from "./pages/Profile";
import UpdateStatus from "./pages/UpdateStatus";
import Timetable from "./pages/Timetable";
import MyAppointments from "./pages/MyAppointments";
import FacultyAppointments from "./pages/FacultyAppointments";
function App() {


return (

    <BrowserRouter>

        <Routes>
            <Route
    path="/appointments-booked"
    element={<BookedAppointments />}
/>
<Route
    path="/notifications"
    element={<Notifications />}
/>
<Route
    path="/my-appointments"
    element={<MyAppointments />}
/>

<Route
    path="/faculty-appointments"
    element={<FacultyAppointments />}
/>
            <Route
                path="/"
                element={<Landing />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/dashboard"
                element={<Dashboard />}
            />

            <Route
                path="/timetable"
                element={<Timetable />}
            />
<Route
    path="/admin"
    element={<AdminPanel />}
/>
            <Route
                path="/update-status"
                element={<UpdateStatus />}
            />
<Route
    path="/book-appointment"
    element={<BookAppointment />}
/>
            <Route
                path="/profile"
                element={<Profile />}
            />

            <Route
                path="/upload-timetable"
                element={<UploadTimetable />}
            />

            <Route
                path="*"
                element={
                    <div className="min-h-screen flex items-center justify-center">
                        <h1 className="text-4xl font-bold text-red-500">
                            404 Page Not Found
                        </h1>
                    </div>
                }
            />

        </Routes>

    </BrowserRouter>

);


}

export default App;
