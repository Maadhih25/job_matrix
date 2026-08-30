import type { jobMatrix } from "./types";

export const generalAdministrationProfessionals: jobMatrix = {
    matrixName: "General Administration Professionals",
    jobs: [
        {
            jobTitles: [
                {title: "Lead Administrative Officer"},
            ],
            publicServiceRank: 9,
            attendanceAllowance: 170,
            basicSalary: 13560,
            jobSteps: [
                {step: 1, jobAllowance: 6330},
                {step: 2, jobAllowance: 7280},
                {step: 3, jobAllowance: 8230},
            ]
        },
        {
            jobTitles:[
                {title: "Principal Administrative Officer"},
                {title: "Administrative Analyst"},
                {title: "Principle Bureau Officer"},
                {title: "Administrator"},
                {title: "Administrator"},
            ],
            publicServiceRank: 8,
            attendanceAllowance: 145,
            basicSalary: 11620,
            jobSteps: [
                {step: 1, jobAllowance: 5420},
                {step: 2, jobAllowance: 6235},
                {step: 3, jobAllowance: 7050},
            ]
        },
        {
            jobTitles: [
                {title: "Senior Administrative Officer"},
                {title: "Senior Bureau Officer"},
                {title: "Senior Officer"},
            ],
            publicServiceRank: 7,
            attendanceAllowance: 125,
            basicSalary: 9845,
            jobSteps: [
                {step: 1, jobAllowance: 4595},
                {step: 2, jobAllowance: 5285},
                {step: 3, jobAllowance: 5975},
            ]
        },
        {
            jobTitles: [
                {title: "Administrative Officer"},
                {title: "Bureau Officer"},
            ],
            publicServiceRank: 5,
            attendanceAllowance: 75,
            basicSalary: 9495,
            jobSteps: [
                {step: 1, jobAllowance: 2850},
                {step: 2, jobAllowance: 3275},
                {step: 3, jobAllowance: 3700},
            ]
        },
        {
            jobTitles: [
                {title: "Assistant Administrative Officer"},
                {title: "Call Attendant"},
                {title: "Assistant Bureau Officer"},
                {title: "Call Center Operator"},
            ],
            publicServiceRank: 4,
            attendanceAllowance: 70,
            basicSalary: 8505,
            jobSteps: [
                {step: 1, jobAllowance: 2555},
                {step: 2, jobAllowance: 2940},
                {step: 3, jobAllowance: 3325},
            ]
        }
    ]
}