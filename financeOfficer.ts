import type { jobMatrix } from "./types";

export const financeOfficer: jobMatrix = {
    matrixName: "Finace Officer",
    jobs: [
        {
            jobTitles: [
                {title: "Lead Finance Officer"},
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
            jobTitles: [
                {title: "Principal Finance Officer"},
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
                {title: "Senior Finance Officer"},
                {title: "Senior Accounts Officer"},
                {title: "Senior Budget Officer"},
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
                {title: "Finance Officer"},
                {title: "Autorizing Officer"},
                {title: "Accounts Officer"},
                {title: "Disbursment Officer"},
                {title: "Budget Officer"},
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
                {title: "Assistant Finance Officer"},
                {title: "Assistant Accounts Officer"},
                {title: "Assistant Budget Officer"},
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