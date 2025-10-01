import { IBaseCreateRequest, IBaseUpdateRequest } from "./base-type";

export interface IProductModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: string;
    name: string;
    price: number;
    description: string;
    primary_image: string;
    secondary_image: string;
}
