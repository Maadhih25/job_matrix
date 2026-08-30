import type { jobMatrix } from "./types";

export const generalAdministrationManagers: jobMatrix = {
    matrixName: "General Administration Managers",
    jobs: [
        {
            jobTitles: [
                {title: "Director General, Administration"},
                {title: "Director General, Administration Affair"},
                {title: "Director General, Coporate Service"},
                {title: "Director General, Bureau Services"},
                {title: "Director General, Coporate Affair"},
            ],
            publicServiceRank: 10,
            attendanceAllowance: 285,
            basicSalary: 18280,
            jobSteps: [
                {step: 1, jobAllowance: 10465},
                {step: 2, jobAllowance: 12035},
                {step: 3, jobAllowance: 13605},
            ]
        },
        {
            jobTitles: [
                {title: "Director, Administrator"},
                {title: "Director, Administration Affair"},
                {title: "Director, Executive Secretariat"},
                {title: "Director, Coporate Service"},
                {title: "Director, Bureau"},
                {title: "Manager, Administration"},
                {title: "Director, Coporate Affair"},
                {title: "Director, Bord Secretariat"},
            ],
            publicServiceRank: 9,
            attendanceAllowance: 205,
            basicSalary: 16080,
            jobSteps: [
                {step: 1, jobAllowance: 7505},
                {step: 2, jobAllowance: 8630},
                {step: 3, jobAllowance: 9755},
            ],
        },
    ]
}