import { IBaseCreateRequest, IBaseUpdateRequest } from "./base-type";

export interface ISizeModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: string;
    product_id: number;
    length: number;
    width: number;
    height: number;
    image: string;
}
