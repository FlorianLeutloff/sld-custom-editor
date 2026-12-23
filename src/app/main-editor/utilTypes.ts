


type ReferenceData = {
    ns:string;
    name:string;
}


type ValidationWorkerMessage = {
    version: string;
    text: string;
}

type ValidationEntry = {
    targetElement: string;
    action: string;
    demandElements?: string[];
    col: number;
    line: number;
    level: number;
}

type ErrorSuggestionData = {
    message: string;
    demandElements?: string[];
}