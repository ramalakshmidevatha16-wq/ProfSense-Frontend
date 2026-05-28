import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import BlurText from "../components/BlurText";
import DecryptedText from "../components/DecryptedText";

const Landing = () => {

    const navigate = useNavigate();

    const [titleAnimationComplete, setTitleAnimationComplete] =
        useState(false);

    return (

        <div
            className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
            style={{
                background:
                    "linear-gradient(to right, #06293D, #061029)"
            }}
        >

            {/* College Logo */}

            <div className="absolute top-4 left-4">

                <img
                    src="/AUlogo.png"
                    alt="College Logo"
                    className="w-32 md:w-40 object-contain"
                />

            </div>


            {/* Website Logo */}

            <img
                src="/ProfClogo.jpeg"
                alt="Website Logo"
                className="w-44 h-44 md:w-60 md:h-60 object-contain mb-4"
            />


            {/* Heading */}

            <BlurText
                text="Welcome to Profsense!"
                delay={150}
                animateBy="words"
                direction="top"
                className="text-3xl md:text-5xl font-bold text-white text-center"
                onAnimationComplete={() =>
                    setTitleAnimationComplete(true)
                }
            />


            {/* Description */}

            {titleAnimationComplete && (

                <div className="mt-4 text-center max-w-2xl px-2">

                    <DecryptedText
                        text={
                            "Revolutionizing faculty availability tracking.\nQuickly know who’s available and where your professors are."
                        }
                        speed={80}
                        maxIterations={20}
                        revealDirection="start"
                        className="text-white text-base md:text-lg leading-relaxed"
                        parentClassName="all-letters"
                        encryptedClassName="encrypted"
                        animateOn="view"
                    />

                </div>

            )}


            {/* Login Button */}

            <button
                onClick={() => navigate("/login")}
                className="mt-10 px-8 py-4 bg-[#FD752C] text-white font-semibold rounded-full shadow-lg hover:bg-[#e06e26] transition-all duration-300"
            >
                Click here to Login
            </button>


            {/* Footer */}

            <div className="absolute bottom-4 w-full text-center px-2">

                <p className="text-sm text-white">

                    Designed and Developed by II IT&DS 2024 - 2028 batch.

                </p>

            </div>

        </div>
    );
};

export default Landing;