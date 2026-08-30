type publicServiceRank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

type jobLevels<TStep extends 1 | 2 | 3> = {
    step: TStep
    jobAllowance: number
}
type jobTitle = {
    title: string
    titleDv?: string
}
type jobs<TRank extends publicServiceRank = publicServiceRank> = {
    jobTitles: jobTitle[]
    publicServiceRank: TRank
    attendanceAllowance: number
    basicSalary: number
    jobSteps: [jobLevels<1>,jobLevels<2>,jobLevels<3>]
}

export type jobMatrix = {
    matrixName: string
    department?: string
    jobs: jobs[]
}