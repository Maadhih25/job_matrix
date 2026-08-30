import type { jobMatrix } from "./types";

export const securityOfficer: jobMatrix = {
    matrixName: "Security Officer",
    jobs: [
        {
          jobTitles: [
             { title: "Security Officer Grade 3" }, 
             { title: "Security Guard Grade 3" }, 
             { title: "Watcher Grade 3" }, 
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
             { title: "Security Officer Grade 2" }, 
             { title: "Security Guard Grade 2" }, 
             { title: "Watcher Grade 2" }, 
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
             { title: "Security Officer Grade 1" }, 
             { title: "Security Guard Grade 1" }, 
             { title: "Watcher Grade 1" }, 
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