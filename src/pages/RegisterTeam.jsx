import { useEffect, useState } from "react";
import { registerTeam, fetchTeams } from "../api/api";
import TeamMembers from "../components/TeamMembers";
import TeamForm from "../components/TeamForm";
import { useNavigate } from "react-router-dom";

export default function RegisterTeam() {
    const navigate = useNavigate();
    const [members, setMembers] = useState([]);
    const [registeredTeamIds, setRegisteredTeamIds] = useState([]);
    const [isRegistering, setIsRegistering] = useState(false);
    const [memberForm, setMemberForm] = useState({
        name: "",
        email: "",
        tg: "",
        level: "",
        gender: "",
        phone_no: ""
    });
    const [errors, setErrors] = useState({
        name: "",
        email: "",
        tg: "",
        level: "",
        gender: "",
        phone_no: ""
    });
    const [editingIndex, setEditingIndex] = useState(null);

    useEffect(() => {
        fetchTeams()
            .then(data => {
                const teamIds = data.map(team => team.team_id_);
                setRegisteredTeamIds(teamIds);
            })
            .catch(err => {
                console.error(err);
            });
    }, []);

    const handleRegisterTeam = () => {
        setIsRegistering(true);

        const levelCount = members.reduce((acc, mem) => {
            acc[mem.level] = (acc[mem.level] || 0) + 1;
            return acc;
        }, {});

        if (Object.values(levelCount).some(count => count > 2)) {
            setErrors({
                ...errors,
                level: "There can be only maximum 2 members from each level"
            });
            setIsRegistering(false);
            return;
        }

        if (members.length > 2) {
            const genderCount = members.reduce((acc, { gender }) => {
                if (gender === "M" || gender === "F") {
                    acc[gender] = (acc[gender] || 0) + 1;
                }
                return acc;
            }, {});

            if (genderCount.M === 4 || genderCount.F === 4) {
                setErrors({
                    ...errors,
                    gender: "The gender ratio should be 2:3 or 3:2"
                });
                setIsRegistering(false);
                return;
            }

            const team = {
                team_id: generateTeamId(),
                members: members
            };

            registerTeam(team)
                .then(res => {
                    console.log(res);
                    navigate("/teams");
                })
                .catch(err => {
                    console.error(err);
                    setIsRegistering(false);
                });
        } else {
            setIsRegistering(false);
        }
    };

    const generateTeamId = () => {
        const allPossibleIds = Array.from({ length: 15 }, (_, i) => i + 1);
        const availableIds = allPossibleIds.filter(id => !registeredTeamIds.includes(id));
        const randomIndex = Math.floor(Math.random() * availableIds.length);
        return availableIds[randomIndex];
    };

    const teamFormProps = {
        members,
        setMembers,
        memberForm,
        setMemberForm,
        editingIndex,
        setEditingIndex,
        admin: false,
        errors,
        setErrors
    };

    const teamMemPrpos = {
        members,
        setMemberForm,
        setMembers,
        setEditingIndex
    };

    return (
        <div className="flex items-center flex-col mb-20 mt-30 w-11/12 mx-auto">
            <button
                onClick={() => navigate("/guidelines")}
                className="px-6 py-3 mb-6 bg-green-600 font-semibold text-white rounded hover:bg-green-700 transition transition-300 cursor-pointer"
            >
                Guidelines
            </button>
            <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Team Registration</h2>
            {registeredTeamIds.length < 15 ? (
                <TeamForm {...teamFormProps} />
            ) : (
                <p className="text-red-600 font-semibold mb-4">Registration is Full</p>
            )}

            <div className="my-6 text-center">
                <button
                    disabled={members.length < 3 || isRegistering}
                    type="button"
                    onClick={handleRegisterTeam}
                    className={`cursor-pointer px-6 py-3 text-white font-semibold rounded-lg shadow transition duration-300 ${
                        members.length < 3 || isRegistering
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-green-600 hover:bg-green-700"
                    }`}
                >
                    {isRegistering ? "Registering..." : "Register Team"}
                </button>

                {members.length < 3 && (
                    <p className="mt-2 text-sm text-gray-600">
                        Minimum of 3 members are needed
                    </p>
                )}

                {members.length === 5 && (
                    <p className="mt-2 text-sm text-gray-600">
                        Team has no empty slots
                    </p>
                )}
            </div>

            {members.length > 0 && <TeamMembers {...teamMemPrpos} />}
        </div>
    );
}
