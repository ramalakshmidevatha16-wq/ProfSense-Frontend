import React from "react";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadTimetable from "./pages/UploadTimetable";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* =========================================
                LANDING PAGE
                ========================================= */}

                <Route
                    path="/"
                    element={<Landing />}
                />


                {/* =========================================
                LOGIN PAGE
                ========================================= */}

                <Route
                    path="/login"
                    element={<Login />}
                />


                {/* =========================================
                FACULTY DASHBOARD
                ========================================= */}

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />


                {/* =========================================
                TIMETABLE PAGE
                ========================================= */}

                <Route
                    path="/upload-timetable"
                    element={<UploadTimetable />}
                />


                {/* =========================================
                FALLBACK ROUTE
                ========================================= */}

                <Route
                    path="*"
                    element={

                        <div
                            className="
                                min-h-screen
                                flex
                                items-center
                                justify-center
                                bg-gray-100
                            "
                        >

                            <h1
                                className="
                                    text-4xl
                                    font-bold
                                    text-red-500
                                "
                            >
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