import type { jobMatrix } from "./types";

export const meteorologist: jobMatrix = {
    matrixName: "Meteorologist",
    jobs: [
        {
            jobTitles: [
                { title: "Chief Meteorologist" }
            ],
            publicServiceRank: 10,
            attendanceAllowance: 325,
            basicSalary: 20850,
            jobSteps: [
                { step: 1,jobAllowance: 11940},
                { step: 2,jobAllowance: 13730},
                { step: 3,jobAllowance: 15520},
            ]
        },
        {
            jobTitles: [
                { title: "Senior Meteorologist" },
                { title: "Senior Weather Analyst" },
            ],
            publicServiceRank: 9,
            attendanceAllowance: 285,
            basicSalary: 18280,
            jobSteps: [
                { step: 1, jobAllowance: 10470},
                { step: 2, jobAllowance: 12040},
                { step: 3, jobAllowance: 13610},
            ]
        },
        {
            jobTitles: [
                { title: "Meteorologist"},
                { title: "Aviation Meteorologist"},
                { title: "Agro Meteorologist"},
                { title: "Weather Analyst"},
                { title: "Forensic Meteorologist"},
                { title: "Hydrow Meteorologist"},
                { title: "Atmospheric Analyst"},
                { title: "Marine Meteorologist"},
            ],
            publicServiceRank: 8,
            attendanceAllowance: 225,
            basicSalary: 8260,
            jobSteps: [
                {step: 1, jobAllowance: 8260},
                {step: 2, jobAllowance: 9500},
                {step: 3, jobAllowance: 10740},
            ]
        },
        {
            jobTitles: [],
            publicServiceRank: 7,
            attendanceAllowance: 200,
            basicSalary: 15720,
            jobSteps: [
                {step: 1, jobAllowance: 7335},
                {step: 2, jobAllowance: 8435},
                {step: 3, jobAllowance: 9535},
            ]
        },
        {
            jobTitles: [
                {title: "Senior Meteorological Technician"},
                {title: "Senior Atmospheric Technician"},
            ],
            publicServiceRank: 6,
            attendanceAllowance: 170,
            basicSalary: 13270,
            jobSteps: [
                {step: 1, jobAllowance: 6190},
                {step: 2, jobAllowance: 7120},
                {step: 3, jobAllowance: 8050},
            ]
        },
        {
            jobTitles: [
                {title:"Meteorological Technician"},
                {title:"Atmospheric Technician"},
            ],
            publicServiceRank: 5,
            attendanceAllowance: 150,
            basicSalary: 11720,
            jobSteps: [
                {step: 1, jobAllowance: 5470},
                {step: 2, jobAllowance: 6290},
                {step: 3, jobAllowance: 7110},
            ]
        },
        {
            jobTitles: [
                {title:"Assistant Meteorological Technician"},
                {title:"Assistant Atmospheric Technician"},
            ],
            publicServiceRank: 4,
            attendanceAllowance: 130,
            basicSalary: 10260,
            jobSteps: [
                {step: 1, jobAllowance: 4785},
                {step: 2, jobAllowance: 5505},
                {step: 3, jobAllowance: 6225},
            ]
        },
    ]
}