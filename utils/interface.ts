export interface TaskData {
    taskName?   : string;
    description?: string;
    type?       : string;
    status?     : string;
    storyPoint? : string;
    assignedTo? : string;
    finishedBy? : string;
    priority?   : string;
    tags?       : string[];
<<<<<<< Updated upstream
    isDeleted?  : boolean
=======
    createdAt?: string;
    isDeleted?  : boolean;
}

export interface SprintData {
    sprintName: string;
    startDate: Date;
    endDate: Date;
    status: string;
>>>>>>> Stashed changes
}