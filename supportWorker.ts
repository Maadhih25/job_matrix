import type { jobMatrix } from "./types";

export const supportWorker: jobMatrix = {
    matrixName: "Support Worker",
    jobs: [
        {
          jobTitles: [
             { title: "Office Assistant Grade 3" },  
             { title: "Masaikathu Grade 3" }, 
             { title: "Housekeeper Grade 3" }, 
             { title: "Janitor Grade 3" }, 
             { title: "Special Support Assistant Grade 3" }, 
             { title: "Foreman Grade 3" }, 
             { title: "Campus Assistant Grade 3" }, 
             { title: "Support Assistant Grade 3" }, 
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
             { title: "Office Assistant Grade 2" },  
             { title: "Masaikathu Grade 2" }, 
             { title: "Housekeeper Grade 2" }, 
             { title: "Janitor Grade 2" }, 
             { title: "Special Support Assistant Grade 2" }, 
             { title: "Foreman Grade 2" }, 
             { title: "Campus Assistant Grade 2" }, 
             { title: "Support Assistant Grade 2" }, { title: "" } //TODO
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
             { title: "Office Assistant Grade 1" },  
             { title: "Masaikathu Grade 1" }, 
             { title: "Housekeeper Grade 1" }, 
             { title: "Janitor Grade 1" }, 
             { title: "Special Support Assistant Grade 1" }, 
             { title: "Foreman Grade 1" }, 
             { title: "Campus Assistant Grade 1" }, 
             { title: "Support Assistant Grade 1" },  //TODO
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