/* eslint-disable import/no-anonymous-default-export */
import { IChangePasswordModel, IForgotPasswordEmailModel, ILoginRequestModel, ILoginResponseModel, IResetPasswordModel } from "@/models/auth";
import { AxiosResponse } from "axios";
import { ApiResponseModel } from "./api";
import httpService from "./http-service";


const endPointBaseURL = `auth`;

const login = async (requestBody: ILoginRequestModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`${endPointBaseURL}/login/`, requestBody);

const updateProfile = async (id : number, requestBody: any): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.put<ApiResponseModel<ILoginResponseModel>>(`${endPointBaseURL}/${id}`, requestBody);

const forgotPassword = async (requestBody: IForgotPasswordEmailModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}/forgot-password/`, requestBody);

const resendOTP = async (): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}/resend-otp/`);

const verifyOTP = async (requestBody: IForgotPasswordEmailModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}/verify-otp/`, requestBody);

const resetPassword = async (requestBody: IResetPasswordModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}/reset-password`, requestBody);

const changePassword = async (requestBody: IChangePasswordModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}/change-password`, requestBody);

const logout = async (): Promise<AxiosResponse<boolean>> => httpService.get<boolean>(`${endPointBaseURL}/logout/`);


export default {
    login,
    logout,
    forgotPassword,
    resendOTP,
    verifyOTP,
    resetPassword,
    changePassword,
    updateProfile
};