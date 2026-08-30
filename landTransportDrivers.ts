import type { jobMatrix } from "./types";

export const landTransportDrivers: jobMatrix = {
    matrixName: "Land Transport Drivers",
    jobs: [
        {
            jobTitles: [
                {title: "Senior Driver"},
                {title: "Senior Bus Driver"},
                {title: "Senior Ambulance Driver"},
                {title: "Senior Pickup Driver"},
                {title: "Senior Van Driver"},
            ],
            publicServiceRank: 4,
            attendanceAllowance: 80,
            basicSalary: 10150,
            jobSteps: [
                {step: 1, jobAllowance: 3045},
                {step: 2, jobAllowance: 3500},
                {step: 3, jobAllowance: 3955},
            ]
        },
        {
            jobTitles: [
                {title: "Driver"},
                {title: "Bus Driver"},
                {title: "Ambulance Driver"},
                {title: "Pickup Driver"},
                {title: "Van Driver"},
            ],
            publicServiceRank: 3,
            attendanceAllowance: 75,
            basicSalary: 9220,
            jobSteps: [
                {step: 1, jobAllowance: 2765},
                {step: 2, jobAllowance: 3180},
                {step: 3, jobAllowance: 3595},
            ]
        },
    ]
}