export interface IApplicationState {
    UserData: IAuthState;
    GeneralData: IGeneralState;
}

export interface IAuthState {
    id: string;
    email: string;
    phone_number: string;
    country_code: string;
    role: string;
    token: string;
    first_name: string;
    last_name: string;
}


export interface IGeneralState {
    showLoader?: boolean;
}