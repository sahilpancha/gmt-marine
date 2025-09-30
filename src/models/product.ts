import { IBaseCreateRequest, IBaseUpdateRequest } from "./base-type";

export interface IProductModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: string;
    name: string;
    price: number;
    description: string;
    primaryImage: string;
    secondaryImage: string;
}
