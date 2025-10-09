export interface ILoginRequestModel {
    email: string;
    password: string;
}

export interface ILoginResponseModel {
    id?: string;
    email?: string;
    phone_number?: string;
    country_code?: string;
    role?: string;
    token: string;
    first_name: string;
    last_name: string;
    address_line1: string;
    address_line2: string;
    country: string;
    province: string;
    city: string;
    countryId: number | null;
    provinceId: number | null;
    cityId: number | null;
    zip: string;
    currency: string;
    currencySymbol: string;
}

export interface IForgotPasswordEmailModel {
    email: string;
}

export interface IResetPasswordModel {
    new_password: string;
    confirm_password: string;
}

export interface IChangePasswordModel {
    old_password: string;
    new_password: string;
    confirm_password: string;
}
