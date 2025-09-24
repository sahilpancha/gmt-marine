import { IBaseCreateRequest, IBaseUpdateRequest } from "./base-type";

export interface ISellerSignupModel extends IBaseCreateRequest, IBaseUpdateRequest {
    first_name: string;
    last_name: string;
    email: string;
    country_code: string;
    phone_number: string;
    password: string;
    address_line1: string;
    address_line2: string;
    country: string;
    province: string;
    city: string;
    zip: string;
    mobile?: string;
    confirm_password?: string;
}
