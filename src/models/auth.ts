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
