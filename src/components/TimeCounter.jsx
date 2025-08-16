import { useCountdown } from "../hooks/UseCountdown"

export default function TimeCounter({ targetDate }) {

    const [days, hours, minutes, seconds] = useCountdown(targetDate);

    return (
        <>
            {days + hours + minutes + seconds <= 0 ? <h2 className="font-clock text-4xl md:text-5xl font-bold text-shadow-lg text-shadow-green-500">Welcome to HackTrail 2.0</h2> : <div className="flex items-center justify-center gap-8 font-clock p-4 md:p-6 ">
                <div>
                    <p className="text-4xl md:text-9xl font-bold text-shadow-lg text-shadow-green-500">{days < 10 ? `0${days}` : days}</p>
                    <span className="text-xs md:text-lg uppercase">days</span>
                </div>
                <div>
                    <p className="text-4xl md:text-9xl font-bold text-shadow-lg text-shadow-green-500">{hours < 10 ? `0${hours}` : hours}</p>
                    <span className="text-xs md:text-lg uppercase">hours</span>
                </div>
                <div>
                    <p className="text-4xl md:text-9xl font-bold text-shadow-lg text-shadow-green-500">{minutes < 10 ? `0${minutes}` : minutes}</p>
                    <span className="text-xs md:text-lg uppercase">minutes</span>
                </div>
                <div>
                    <p className="text-4xl md:text-9xl font-bold text-shadow-lg text-shadow-green-500">{seconds < 10 ? `0${seconds}` : seconds}</p>
                    <span className="text-xs md:text-lg uppercase">seconds</span>
                </div>
            </div>}
        </>
    )
}