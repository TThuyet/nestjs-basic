export class ResponseData<T> {
    data: T | T[];
    statusCode: number;
    message: string;
    
    constructor( code: number,  message: string,  data: T | T[]) {
        this.statusCode = code;
        this.message = message;
        this.data = data;

        return this
    }
}