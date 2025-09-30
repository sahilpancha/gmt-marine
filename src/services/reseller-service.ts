/* eslint-disable import/no-anonymous-default-export */
import { ILoginResponseModel } from "@/models/auth";
import { AxiosResponse } from "axios";
import { ApiResponseModel } from "./api";
import httpService from "./http-service";
import { ISellerSignupModel, ResellerStatus } from "@/models/seller";


const endPointBaseURL = `reseller`;

const signup = async (requestBody: ISellerSignupModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`${endPointBaseURL}/signup/`, requestBody);

const updateReseller = async (id: number, requestBody: ISellerSignupModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/update/${id}`, requestBody);

const getAllReseller = async (query? : any): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}/${query ? query : ''}`);

const updateResellerStatus = async (id: number, requestBody: ResellerStatus): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/update-status/${id}`, requestBody);

const deleteReseller = async (id: number): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.delete<ApiResponseModel<any>>(`${endPointBaseURL}/${id}`);

export default {
    signup,
    updateReseller,
    getAllReseller,
    updateResellerStatus,
    deleteReseller
};