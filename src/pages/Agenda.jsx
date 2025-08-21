export default function Agenda() {

    const agenda = [
        { time: "05:45:00", activity: "Seated (Display Advertisement)" },
        { time: "", activity: "Display Advertisement (Pixel Computers, Certix, deko-outlets)" },
        { time: "06:00:00", activity: "Opening Ceremony" },
        { time: "", activity: "Welcome Speech (President)" },
        { time: "06:10:00", activity: "Guest's Speech" },
        { time: "06:30:00", activity: "1- Introduction" },
        { time: "", activity: "2- Rules and Regulations" },
        { time: "", activity: "3- Information Regarding Phases" },
        { time: "07:15:00", activity: "Problem Assigning" },
        { time: "07:30:00", activity: "Phase 01 begin" },
        { time: "", activity: "Certix Agent's Speech (10 minutes)" },
        { time: "09:30:00", activity: "Phase 01 end, begin Phase 01 Evaluation" },
        { time: "", activity: "Interval (sponsorship shoutouts: yadia, D.V.S computer, deko-outlets, Certix, A plus computers, Pixel Computers)" },
        { time: "12:30:00", activity: "Phase 01 Evaluation end, Phase 02 begin" },
        { time: "02:00:00", activity: "Coffee Time - Token Distribution" },
        { time: "08:00:00", activity: "Phase 02 End" },
        { time: "09:00:00", activity: "Breakfast (sponsorship shoutouts: yadia, D.V.S computer, deko-outlets, Certix, A plus computers, Pixel Computers)" },
        { time: "12:00:00", activity: "Evaluation End" },
        { time: "12:15:00", activity: "Announce Winners" },
        { time: "", activity: "Sponsorship shoutouts (yadia, D.V.S computer, deko-outlets, Certix, A plus computers, Pixel Computers)" },
        { time: "12:20:00", activity: "Prize Giving" },
        { time: "12:30:00", activity: "Chief Guest's Speech" },
        { time: "12:50:00", activity: "Thank You Speech (Vice-President)" },
        { time: "13:00:00", activity: "The End" },
    ];

    return (
        <div className="w-11/12 mx-auto mt-30 mb-20">
            <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">HackTrail 2.0 Agenda</h2>
            <table className="w-full table-auto text-center rounded-md shadow shadow-green-800/15 bg-white overflow-hidden ">
                <thead className="uppercase text-white text-sm">
                    <tr className="bg-green-600">
                        <th className="px-1 py-2 md:px-2 md:py-2 border border-white-300">Time</th>
                        <th className="px-1 py-2 md:px-2 md:py-2 border border-white-300">Activity Description</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {agenda.map((item, idx) => (
                        <tr key={idx} className={`border-b-[1px] border-green-400 ${idx % 2 === 0 ? "bg-green-50" : ""}`}>
                            <td className="px-1 py-2 md:px-2 md:py-2 border border-green-300">{item.time}</td>
                            <td className="px-1 py-2 md:px-2 md:py-2 border border-green-300 text-left">{item.activity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}