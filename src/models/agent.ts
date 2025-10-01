import { IBaseCreateRequest, IBaseUpdateRequest } from "./base-type";

export interface IAgentModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: number;
    first_name: string;
    last_name: string;
    role: "admin" | "agent" | "reseller";
    email: string;
    country_code: string;
    phone_number: string;
    address_line1: string;
    address_line2: string;
    country: string;
    province: string;
    city: string;
    zip: string;
    status: "active" | "inactive";
}
