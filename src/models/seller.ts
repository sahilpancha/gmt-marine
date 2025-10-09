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
  countryId: number;
  province: string;
  provinceId: number;
  city: string;
  cityId: number;
  zip: string;
  currency: string;
  currencySymbol: string;
  mobile?: string;
  confirm_password?: string;
}

export interface Reseller {
  id: number;
  first_name: string;
  last_name: string;
  role: "admin" | "agent" | "reseller";
  email: string;
  country_code: string;
  phone_number: string;
  address_line1: string;
  address_line2: string;
  country: string;
  countryId: number;
  province: string;
  provinceId: number;
  city: string;
  cityId: number;
  zip: string;
  status: "active" | "inactive";
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ResellerStatus {
  status: string;
}