import type { jobMatrix } from "./types";

export const securityOfficer: jobMatrix = {
    matrixName: "Security Officer",
    jobs: [
        {
          jobTitles: [
             { title: "" } // TODO
          ],
          publicServiceRank: 3,
          attendanceAllowance: 75,
          basicSalary: 9005,
          jobSteps: [
            { step: 1, jobAllowance: 2705 },
            { step: 2, jobAllowance: 3110 },
            { step: 3, jobAllowance: 3515 }
          ]
        },
        {
          jobTitles: [
             { title: "" } // TODO
          ],
          publicServiceRank: 2,
          attendanceAllowance: 65,
          basicSalary: 8270,
          jobSteps: [
            { step: 1, jobAllowance: 2480 },
            { step: 2, jobAllowance: 2850 },
            { step: 3, jobAllowance: 3220 }
          ]
        },
        {
          jobTitles: [
             { title: "" } // TODO
          ],
          publicServiceRank: 1,
          attendanceAllowance: 60,
          basicSalary: 7535,
          jobSteps: [
            { step: 1, jobAllowance: 2260 },
            { step: 2, jobAllowance: 2600 },
            { step: 3, jobAllowance: 2940 }
          ]
        },
    ]
}