import { statusCodes } from "./status-code.helper.js";


// 401
export class BadRequestException extends Error {
    code = statusCodes.BAD_REQUEST;
    name = "BadRequesException";
    constructor(message = "BadRequestException") {
        super(message);
    }
}


// 401 quy dinh voi FE la khi gap thi logout
//40001: quy dinh rieng voi FE, khi gap thi logout
export class UnauthorizedException extends Error {
    code = statusCodes.UNAUTHORIZED;
    name = "UnauthorizedException";
    constructor(message = "UnauthorizedException") {
        super(message);
    }
}


//403 quy dinh voi FE la khi gap thi goi api refresh token de lay access token moi roi goi lai api cu
export class ForbiddenException extends Error {
    code = statusCodes.FORBIDDEN;
    name = "ForbiddenException";
    constructor(message = "ForbiddenException") {
        super(message);
    }
}


// 404
export class NotfoundException extends Error {
    code = statusCodes.NOT_FOUND;
    name = "NotFoundException";
    constructor(message = "NotFoundException") {
        super(message);
    }   
}

//500
export class InternalServerException extends Error {
    code = statusCodes.INTERNAL_SERVER;
    name = "InternalServerException";
    constructor(message = "InternalServerException") {
        super(message);
    }
}
