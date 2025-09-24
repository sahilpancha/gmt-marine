/* eslint-disable import/no-anonymous-default-export */
import { ILoginResponseModel } from "@/models/auth";
import { AxiosResponse } from "axios";
import { ApiResponseModel } from "./api";
import httpService from "./http-service";
import { ISellerSignupModel } from "@/models/seller";


const endPointBaseURL = `reseller`;

const signup = async (requestBody: ISellerSignupModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`${endPointBaseURL}/signup/`, requestBody);

const updateReseller = async (id: number, requestBody: ISellerSignupModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/update/${id}`, requestBody);


export default {
    signup,
    updateReseller,
};