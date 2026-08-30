import type { jobMatrix } from "./types";

export const meteorologicalManagers: jobMatrix = {
    matrixName: "Meteorological Managers",
    jobs: [
        {
            jobTitles: [
                {title: "Director General, Meteorology"},
            ],
            publicServiceRank: 10,
            attendanceAllowance: 360,
            basicSalary: 23140,
            jobSteps: [
                {step: 1, jobAllowance: 13255},
                {step: 2, jobAllowance: 15245},
                {step: 3, jobAllowance: 17235},
            ]
        },
        {
            jobTitles: [
                {title: "Director, Meteorology"},
            ],
            publicServiceRank: 9,
            attendanceAllowance: 310,
            basicSalary: 20105,
            jobSteps: [
                {step: 1, jobAllowance: 11515},
                {step: 2, jobAllowance: 13240},
                {step: 3, jobAllowance: 14965},
            ]
        },
    ],
}