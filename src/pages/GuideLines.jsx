export default function GuideLines() {

    const criteria = [
        {
            Criteria_ID: "C1",
            Description: "Problem Understanding & Solution Relevance",
            Evaluation_method: "Ideation presentation",
            Proportion: "20%"
        },
        {
            Criteria_ID: "C2",
            Description: "Functionality",
            Evaluation_method: "Final product evaluation",
            Proportion: "40%"
        },
        {
            Criteria_ID: "C3",
            Description: "Usability & UI/UX",
            Evaluation_method: "Final product evaluation",
            Proportion: "10%"
        },
        {
            Criteria_ID: "C4",
            Description: "Technical Implementation",
            Evaluation_method: "Code evaluation and viva",
            Proportion: "10%"
        },
        {
            Criteria_ID: "C5",
            Description: "Presentation & Demo",
            Evaluation_method: "Final product presentation and demonstration",
            Proportion: "10%"
        },
        {
            Criteria_ID: "C6",
            Description: "Team Activities",
            Evaluation_method: "Team contribution and collaboration evaluation",
            Proportion: "10%"
        }
    ]

    const colors = [
        "#ff4c4c",
        "#ff9933",
        "#ffd933",
        "#33cc33",
        "#3399ff",
        "#cc33ff"
    ];

    return (
        <div className="w-11/12 mx-auto mt-30 mb-20">
            <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">HackTrail 2.0 Guidelines</h2>

            {/* About HackTrail */}
            <section className="bg-green-50 rounded-md border-[1.5px] border-green-600 shadow-lg shadow-green-800/15 p-6 mb-12">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">About HackTrail</h3>
                <ul className="list-decimal space-y-3 text-gray-800 ml-5">
                    <li>
                        <span className="font-semibold text-gray-900">Event Phases:</span>
                        <ul className="list-disc ml-6 mt-2 space-y-1">
                            <li><span className="font-semibold text-gray-900">Phase 1:</span> Solution Identification & Presentation</li>
                            <li><span className="font-semibold text-gray-900">Phase 2:</span> Product Implementation & Final Presentation</li>
                        </ul>
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Event Duration:</span> HackTrail 2.0 is a two-day overnight event, held on consecutive days.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Use of AI:</span> Participants are allowed to use any AI tools throughout the event.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Judging Criteria:</span> Winners will be selected by the judging panel based on overall performance and the quality and scope of the identified solution.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Time Management:</span> All teams must strictly adhere to the event schedule and timers.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Equipment and Internet:</span> Be sure to bring your own internet source and any other necessary equipment.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Registration Fee:</span> A fee of 200 Rs is required to complete the team registration process.
                    </li>

                </ul>
            </section>

            {/* Evaluation Criteria */}
            <section className="bg-green-50 rounded-md border-[1.5px] border-green-600 shadow-lg shadow-green-800/15 p-6 mb-12">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Evaluation Criteria</h3>
                {/* <img src={criteria} alt="criteria-table" /> */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                    <svg className="w-full md:w-1/2" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" style={{ fontFamily: "Arial, sans-serif", fontSize: "2px" }}>
                        <circle r={10} cx={12} cy={13} fill="white" />

                        <circle r={5} cx={12} cy={13} fill="transparent"
                            stroke={colors[0]}
                            strokeWidth={10}
                            strokeDasharray="6.28 31.4"
                            strokeDashoffset={0}
                            transform="rotate(-90) translate(-24 0)" />

                        <circle r={5} cx={12} cy={13} fill="transparent"
                            stroke={colors[1]}
                            strokeWidth={10}
                            strokeDasharray="12.56 31.4"
                            strokeDashoffset={-6.28}
                            transform="rotate(-90) translate(-24 0)" />

                        <circle r={5} cx={12} cy={13} fill="transparent"
                            stroke={colors[2]}
                            strokeWidth={10}
                            strokeDasharray="3.14 31.4"
                            strokeDashoffset={-18.84}
                            transform="rotate(-90) translate(-24 0)" />

                        <circle r={5} cx={12} cy={13} fill="transparent"
                            stroke={colors[3]}
                            strokeWidth={10}
                            strokeDasharray="3.14 31.4"
                            strokeDashoffset={-22.0}
                            transform="rotate(-90) translate(-24 0)" />

                        <circle r={5} cx={12} cy={13} fill="transparent"
                            stroke={colors[4]}
                            strokeWidth={10}
                            strokeDasharray="3.14 31.4"
                            strokeDashoffset={-25.14}
                            transform="rotate(-90) translate(-24 0)" />

                        <circle r={5} cx={12} cy={13} fill="transparent"
                            stroke={colors[5]}
                            strokeWidth={10}
                            strokeDasharray="3.14 31.4"
                            strokeDashoffset={-28.28}
                            transform="rotate(-90) translate(-24 0)" />
                    </svg>
                    <table className="w-full md:w-3/4 table-auto text-center rounded-md shadow shadow-green-100 bg-white overflow-hidden">
                        <thead className="uppercase text-white text-sm">
                            <tr className=" bg-green-600 ">
                                <th className="px-1 py-2 md:px-2 md:py-2 border border-white-300">Criteria</th>
                                <th className="px-1 py-2 md:px-2 md:py-2 border border-white-300">Description</th>
                                <th className="px-1 py-2 md:px-2 md:py-2 border border-white-300">Evaluation</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {criteria.map((cr_, idx) => {
                                return (
                                    <tr className="border-b-[1px] border-green-400">
                                        <td className="px-1 py-2 md:px-2 md:py-2 border border-green-300">   <div className={`rounded-full w-4 h-4 mx-auto`} style={{ backgroundColor: colors[idx] }}></div></td>
                                        <td className="px-1 py-2 md:px-2 md:py-2 border border-green-300">{cr_.Description}</td>
                                        <td className="px-1 py-2 md:px-2 md:py-2 border border-green-300">{cr_.Evaluation_method}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </section>
            <section className="bg-green-50 rounded-md border-[1.5px] border-green-600 shadow-lg shadow-green-800/15 p-6 mb-12">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Individual Registration</h3>
                <ul className="list-decimal space-y-3 text-gray-800 ml-5">
                    <li>
                        <span className="font-semibold text-gray-900">Email Requirement:</span> Registration must be done using your Faculty of Technology email: <code>name_xxxxxxxx@fot.ruh.ac.lk</code>
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Telephone Requirement:</span> You must register with a valid mobile number that is reachable via WhatsApp.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">TG Number Requirement:</span> You must provide a valid TG number assigned by the Faculty of Technology (e.g., <code>TG/2021/001</code>).
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Academic Level Diversity:</span>
                        Each team must include members from at least <strong>three different academic levels</strong>. A maximum of 2 members can be from the same level.
                        <ul className="list-disc ml-6 mt-2 space-y-1">
                            <li><strong>Level 0:</strong> Batch 9</li>
                            <li><strong>Level 1:</strong> Batch 8</li>
                            <li><strong>Level 2:</strong> Batch 7</li>
                            <li><strong>Level 3:</strong> Batch 6</li>
                            <li><strong>Level 4:</strong> Batch 5</li>
                        </ul>
                        <p className="mt-2 text-gray-700">
                            <strong>Example:</strong> 2 members from Level 2, 2 members from Level 3, and 1 member from Level 1.
                        </p>
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Gender Ratio:</span> Teams must follow either a <strong>2:3 or 3:2</strong> ratio of boys to girls (or vice versa).
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Joining a Team:</span> If there are pre-registered teams with empty slots, you can join them through the portal.
                    </li>
                </ul>
            </section>

            {/* About Team */}

            <section className="bg-green-50 rounded-md border-[1.5px] border-green-600 shadow-lg shadow-green-800/15 p-6 mb-12">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Team Registration</h3>
                <ul className="list-decimal space-y-3 text-gray-800 ml-5">
                    <li>
                        <span className="font-semibold text-gray-900">Team Composition:</span> Each team must consist of exactly 5 members, including both boys and girls.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Registration:</span> All team members must register through the official registration portal.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Minimum Team Members:</span> A team must have at least 3 members to register.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Email Requirement:</span> Registration must be done using your Faculty of Technology email: <code>name_xxxxxxxx@fot.ruh.ac.lk</code>
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Telephone Requirement:</span> You must register with a valid mobile number that is reachable via WhatsApp.
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Academic Level Diversity:</span>Each team must include members from at least <strong>three different academic levels</strong>. A maximum of 2 members can be from the same level.
                        <ul className="list-disc ml-6 mt-2 space-y-1">
                            <li><strong>Level 0:</strong> Batch 9</li>
                            <li><strong>Level 1:</strong> Batch 8</li>
                            <li><strong>Level 2:</strong> Batch 7</li>
                            <li><strong>Level 3:</strong> Batch 6</li>
                            <li><strong>Level 4:</strong> Batch 5</li>
                        </ul>
                        <p className="mt-2 text-gray-700">
                            <strong>Example:</strong> 2 members from Level 2, 2 members from Level 3, and 1 member from Level 1.
                        </p>
                    </li>
                    <li>
                        <span className="font-semibold text-gray-900">Gender Ratio:</span> Teams must follow either a <strong>2:3 or 3:2</strong> ratio of boys to girls (or vice versa).
                    </li>
                </ul>
            </section>

            <section className="bg-green-50 rounded-md border-[1.5px] border-green-600 shadow-lg shadow-green-800/15 p-6 mb-12">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Inquiries For Registration</h3>
                <p className="mb-4 text-gray-700">
                    For any of the following, please contact the coordinators below:
                </p>
                <ul className="list-decimal space-y-2 text-gray-800 ml-5">
                    <li>Changing your registered team</li>
                    <li>Updating or replacing a team member</li>
                    <li>Assistance with the registration process</li>
                    <li>General event-related questions</li>
                </ul>
                <div className="mt-5 space-y-3">
                    <p>
                        <span className="font-semibold text-gray-900">Asela:</span>{" "}
                        <a
                            href="https://wa.me/94771242254"
                            className="inline-block hover:underline text-blue-500"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            077 124 2254
                        </a>
                    </p>
                    <p>
                        <span className="font-semibold text-gray-900">Chirath:</span>{" "}
                        <a
                            href="https://wa.me/94786268640"
                            className="inline-block hover:underline text-blue-500"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            078 626 8640
                        </a>
                    </p>
                    <p>
                        <span className="font-semibold text-gray-900">Email:</span>{" "}
                        <a
                            href="mailto:ictscruh@gmail.com"
                            className="inline-block hover:underline text-blue-500"
                        >
                            icscruh@gmail.com
                        </a>
                        {" , "}
                        <a
                            href="mailto:ictsc@fot.ruh.ac.lk"
                            className="inline-block hover:underline text-blue-500"
                        >
                            ictsc@fot.ruh.ac.lk
                        </a>
                    </p>
                </div>
            </section>

        </div>
    );
}
