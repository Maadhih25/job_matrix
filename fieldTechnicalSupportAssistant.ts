import type { jobMatrix } from "./types";

export const fieldTechnicalSupportAssistant: jobMatrix = {
    matrixName: "Field Technical Support Assistant",
    jobs: [
        {
            jobTitles: [
                {title:"Senior Farm Hand"},
                {title:"Senior Tuna Sampler"},
                {title:"Senior Public Health Program Assistant"},
                {title:"Senior Clinical aide"},
                {title:"Senior Survay Assistant"},
                {title:"Senior Plant Protection Assistant"},
                {title:"Senior Fisheries Ranger"},
                {title:"Senior veterinary Assistant"},
                {title:"Senior Nursery Assistant(Merine Research)"},
            ],
            publicServiceRank: 4,
            attendanceAllowance: 70,
            basicSalary: 8890,
            jobSteps: [
                {step: 1, jobAllowance: 2670},
                {step: 2, jobAllowance: 3070},
                {step: 3, jobAllowance: 3470},
            ]
        },
        {
            jobTitles:[
                {title: "Fisheries Ranger"},
                {title: "Clinical aide"},
                {title: "Meteorological Technical Assistant"},
                {title: "Field Assistant"},
                {title: "Farm Hand"},
                {title: "Public Health Program Assistant"},
                {title: "Tuna Sampler"},
                {title: "ICT Support Assistant"},
                {title: "Therapy Assistant"},
            ],
            publicServiceRank: 3,
            attendanceAllowance: 65,
            basicSalary: 8285,
            jobSteps:[
                {step: 1, jobAllowance: 2485},
                {step: 2, jobAllowance: 2860},
                {step: 3, jobAllowance: 3235},
            ]
        }
    ]
}