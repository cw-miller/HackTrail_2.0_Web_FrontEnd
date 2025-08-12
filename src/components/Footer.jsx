import logo from "../assets/ICTSC logo.png";

export default function Footer() {
    return (
        <footer className="bg-gray-800 shadow-sm w-full">
            <div className="w-11/12 mx-auto p-6 text-center space-y-2.5">
            <img className="w-28 md:w-32 mx-auto" src={logo} alt="ICTSC Logo" />
                <p className="text-sm text-gray-400">
                    <span className="font-medium text-gray-300">For Inquiries:</span>
                </p>

                <div className="space-y-2">
                    <p className="text-sm text-gray-400">
                    Asela:{" "}
                    <a
                        href="https://wa.me/94786268640"
                        className="inline-block hover:underline text-blue-400"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        077 124 2254
                    </a>
                </p>
                <p className="text-sm text-gray-400">
                    Chirath:{" "}
                    <a
                        href="https://wa.me/94786268640"
                        className="inline-block hover:underline text-blue-400"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        078 626 8640
                    </a>
                </p>

                </div>
                <p className="text-sm text-gray-400 inline-flex gap-2.5 mx-auto">
                    Email:{" "}
                    <a
                        href="mailto:ictscruh@gmail.com"
                        className="inline-block hover:underline text-blue-400"
                    >
                        ictscruh@gmail.com
                    </a>
                    <a
                        href="mailto:ictsc@fot.ruh.ac.lk"
                        className="inline-block hover:underline text-blue-400"
                    >
                        ictsc@fot.ruh.ac.lk
                    </a>
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400 pt-2">
                    © 2025{" "}
                    <a href="#" className="hover:underline">
                        ICTSC™
                    </a>. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}
