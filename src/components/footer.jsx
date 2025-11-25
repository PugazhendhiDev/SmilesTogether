import React from "react";
import { Instagram, Linkedin } from "lucide-react";

function Footer() {
    return (
        <div className="flex flex-col gap-4 justify-center items-center pt-20 pb-10 px-4 md:px-10 bg-gray-100 text-neutral-100">
            <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
                <div>
                    <h2 className="text-blue-700 font-bold text-lg mb-2">SMILESTOGETHER</h2>
                    <p className="text-sm text-gray-500">
                        A student-led initiative standing together to serve society through compassion, unity, and innovation. Because every smile counts.
                    </p>
                </div>

                <div>
                    <h2 className="text-blue-700 font-bold text-lg mb-2">Quick Links</h2>
                    <ul className="space-y-1 text-sm text-gray-500">
                        <li><a href="/about" className="hover:underline">About Us</a></li>
                        <li><a href="/" className="hover:underline">Events</a></li>
                        <li><a href="/volunteer" className="hover:underline">Volunteer</a></li>
                        <li><a href="/" className="hover:underline">Donate</a></li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-blue-700 font-bold text-lg mb-2">Contact</h2>
                    <p className="text-sm text-gray-500">Email: <a href="mailto:smilestogetherteam@gmail.com" className="hover:underline">smilestogetherteam@gmail.com</a></p>
                    <p className="text-sm text-gray-500">SmilesTogether,<br />Bangalore Highway Road, Kuthambakkam, Chennai, Tamil Nadu - 600124</p>
                </div>

                <div>
                    <h2 className="text-blue-700 font-bold text-lg mb-2">Follow Us</h2>
                    <div className="flex gap-4 mt-2">
                        <a href="https://www.linkedin.com/company/smilestogether/" aria-label="Linkedin">
                            <Linkedin className="text-gray-500 w-5 h-5 hover:text-blue-800" />
                        </a>
                        <a href="https://www.instagram.com/smiles.together/" aria-label="Instagram">
                            <Instagram className="text-gray-500 w-5 h-5 hover:text-blue-800" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="w-full text-center text-gray-500 border-t border-gray-500 pt-6 mt-6 text-sm">
                © {new Date().getFullYear()} SMILESTOGETHER. All rights reserved.
            </div>
        </div>
    );
}

export default Footer;