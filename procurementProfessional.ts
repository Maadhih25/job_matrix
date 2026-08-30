import type { jobMatrix } from "./types";

export const procurementProfessional: jobMatrix = {
    matrixName: "Procurement Professional",
    jobs: [
        {
            jobTitles: [{ title: "chief Procurement Officer" }],
            publicServiceRank: 10,
            attendanceAllowance: 225,
            basicSalary: 17995,
            jobSteps: [
                { step: 1, jobAllowance: 8400 },
                { step: 2, jobAllowance: 9660 },
                { step: 3, jobAllowance: 10920 },
            ],
        },
        {
            jobTitles: [
                { title: "Lead Procurement Officer" },
                { title: "Senior Procurement Officer" },
                { title: "Procurement Specialist" },
                { title: "Procurement Consult" },
                { title: "Sourcing Specialist" },
            ],
            publicServiceRank: 9,
            attendanceAllowance: 170,
            basicSalary: 13560,
            jobSteps: [
                { step: 1, jobAllowance: 6330 },
                { step: 2, jobAllowance: 7280 },
                { step: 3, jobAllowance: 8230 },
            ],
        },
        {
            jobTitles: [
                { title: "Principle Procurement Officer" },
                { title: "Procurement Analyst" },
                { title: "Principle Logistics Officer" },
            ],
            publicServiceRank: 8,
            attendanceAllowance: 145,
            basicSalary: 11620,
            jobSteps: [
                { step: 1, jobAllowance: 5420 },
                { step: 2, jobAllowance: 6235 },
                { step: 3, jobAllowance: 7050 }
            ]
        },
        {
            jobTitles: [
                { title: "Senior Procurement Officer" },
                // TODO
            ],
            publicServiceRank: 7,
            attendanceAllowance: 125,
            basicSalary: 9845,
            jobSteps: [
                { step: 1, jobAllowance: 4595 },
                { step: 2, jobAllowance: 5285 },
                { step: 3, jobAllowance: 5975 }
            ]
        },
        {
            jobTitles: [
                { title: "Procurement Officer" }
                // TODO
            ],
            publicServiceRank: 5,
            attendanceAllowance: 75,
            basicSalary: 9495,
            jobSteps: [
                { step: 1, jobAllowance: 2850 },
                { step: 2, jobAllowance: 3275 },
                { step: 3, jobAllowance: 3700 }
            ]
        },
        {
          jobTitles: [
             { title: "Assistant Procurement Officer" }
             // TODO
          ],
          publicServiceRank: 4,
          attendanceAllowance: 70,
          basicSalary: 2555,
          jobSteps: [
            { step: 1, jobAllowance: 2555 },
            { step: 2, jobAllowance: 2940 },
            { step: 3, jobAllowance: 3325 }
          ]
        },
    ],
};
