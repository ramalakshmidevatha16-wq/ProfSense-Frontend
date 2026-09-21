import { getStoredUser } from "../helpers/storage";
import React, { useRef, useState } from "react";

const UploadTimetable = () => {
    const user = getStoredUser();

console.log("DIRECT SESSION:",
    JSON.parse(sessionStorage.getItem("user"))
);

console.log("USER FROM HELPER:", user);

if (
    !user ||
    user.role !== "admin"
) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <h1 className="text-2xl font-bold text-red-500">
                Access Denied
            </h1>
        </div>
    );
}

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {

        const selectedFile = event.target.files[0];

        if (selectedFile) {

            setFile(selectedFile);

            console.log("SELECTED FILE:", selectedFile);
        }
    };


    const handleUpload = async () => {

        if (!file) {

            alert("Please select an Excel file first");

            return;
        }

        try {

            setLoading(true);

            const formData = new FormData();

            formData.append("file", file);

            console.log("Uploading:", file.name);

            const response = await fetch(
                "http://localhost/Profsense-backend/api/timetable/import_master_timetable.php",
                {
                    method: "POST",
                    body: formData
                }
            );

            const text = await response.text();

            console.log("RAW RESPONSE:", text);

            let data;

            try {

                data = JSON.parse(text);

            } catch (e) {

                console.error("JSON ERROR:", e);

                alert("Backend returned invalid JSON");

                return;
            }

            if (data.success) {

                alert(
                    `Upload successful\nInserted Rows: ${data.inserted_rows}`
                );

                setFile(null);

            } else {

                alert(data.message || "Upload failed");
            }

        } catch (error) {

            console.error("UPLOAD ERROR:", error);

            alert("Server error while uploading");

        } finally {

            setLoading(false);
        }
    };


    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#fffaf5"
            }}
        >

            <div
                style={{
                    width: "500px",
                    background: "#fff",
                    padding: "30px",
                    borderRadius: "20px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
                }}
            >

                <h1>

                    Upload Master Timetable

                </h1>

                <p>

                    Select Excel file (.xlsx / .xls)

                </p>


                {/* Hidden file input */}

                <input
                    type="file"
                    accept=".xlsx,.xls"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    style={{
                        display: "none"
                    }}
                />


                {/* Select file button */}

                <button

                    type="button"

                    onClick={() => {

                        fileInputRef.current.click();

                    }}

                    style={{
                        width: "100%",
                        padding: "15px",
                        background: "#f59e0b",
                        border: "none",
                        borderRadius: "10px",
                        color: "white",
                        fontSize: "16px",
                        cursor: "pointer"
                    }}

                >

                    Choose Excel File

                </button>



                {file && (

                    <div
                        style={{
                            marginTop: "20px",
                            padding: "15px",
                            background: "#ecfdf5",
                            borderRadius: "10px"
                        }}
                    >

                        <strong>

                            Selected:

                        </strong>

                        <br />

                        {file.name}

                    </div>

                )}



                <button

                    type="button"

                    onClick={handleUpload}

                    disabled={loading}

                    style={{
                        width: "100%",
                        marginTop: "20px",
                        padding: "15px",
                        background:
                            loading
                                ? "#999"
                                : "#FD752C",

                        border: "none",

                        borderRadius: "10px",

                        color: "white",

                        fontSize: "16px",

                        cursor:
                            loading
                                ? "not-allowed"
                                : "pointer"
                    }}

                >

                    {

                        loading

                            ? "Uploading..."

                            : "Upload Timetable"

                    }

                </button>

            </div>

        </div>

    );
};

export default UploadTimetable;