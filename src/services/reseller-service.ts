/* eslint-disable import/no-anonymous-default-export */
import { ILoginResponseModel } from "@/models/auth";
import { AxiosResponse } from "axios";
import { ApiResponseModel } from "./api";
import httpService from "./http-service";
import { ISellerSignupModel, ResellerStatus } from "@/models/seller";
import { Pagination } from "@/models/base-type";


const endPointBaseURL = `reseller`;

const signup = async (requestBody: ISellerSignupModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`${endPointBaseURL}/signup/`, requestBody);

const updateReseller = async (id: number, requestBody: ISellerSignupModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/update/${id}`, requestBody);

const getAllReseller = async (
    search: string,
    status: string,
    pagination: Pagination
): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${status ? `&status=${status}` : ""}`);

const getSearchedResellers = async (
    size_id: number,
    finish_id: number,
): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}/find-searched-resellers?size_id=${size_id ?? ''}&finish_id=${finish_id ?? ''}`);

const updateResellerStatus = async (id: number, requestBody: ResellerStatus): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/update-status/${id}`, requestBody);

const deleteReseller = async (id: number): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.delete<ApiResponseModel<any>>(`${endPointBaseURL}/${id}`);

const getDashboardData = async (): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}/dashboard`);

export default {
    signup,
    updateReseller,
    getAllReseller,
    getSearchedResellers,
    updateResellerStatus,
    deleteReseller,
    getDashboardData
};