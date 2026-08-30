import type { jobMatrix } from "./types";

export const climatologist: jobMatrix = {
  matrixName: "climatologist",
  jobs: [
    {
      jobTitles: [{ title: "chief climatologist" }],
      publicServiceRank: 10,
      attendanceAllowance: 325,
      basicSalary: 20850,
      jobSteps: [
        { step: 1, jobAllowance: 11940 },
        { step: 2, jobAllowance: 13730 },
        { step: 3, jobAllowance: 15520 },
      ],
    },
    {
      jobTitles: [{ title: "Senior climatologist" }],
      publicServiceRank: 9,
      attendanceAllowance: 285,
      basicSalary: 18280,
      jobSteps: [
        { step: 1, jobAllowance: 10470 },
        { step: 2, jobAllowance: 12040 },
        { step: 3, jobAllowance: 13610 },
      ],
    },
    {
      jobTitles: [{ title: "climatologist" }],
      publicServiceRank: 8,
      attendanceAllowance: 225,
      basicSalary: 17695,
      jobSteps: [
        { step: 1, jobAllowance: 8260 },
        { step: 2, jobAllowance: 9500 },
        { step: 3, jobAllowance: 10740 },
      ],
    },
    {
      jobTitles: [{ title: "Assistant climatologist" }],
      publicServiceRank: 7,
      attendanceAllowance: 200,
      basicSalary: 15720,
      jobSteps: [
        { step: 1, jobAllowance: 7335 },
        { step: 2, jobAllowance: 8435 },
        { step: 3, jobAllowance: 9535 },
      ],
    },
  ],
};
