import { IBaseCreateRequest, IBaseUpdateRequest } from "./base-type";

export interface IFinishModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: string;
    name: string;
    code: string;
}
