/* eslint-disable import/no-anonymous-default-export */
import { ILoginResponseModel } from "@/models/auth";
import { AxiosResponse } from "axios";
import { ApiResponseModel } from "./api";
import httpService from "./http-service";
import { ISellerSignupModel, ResellerStatus } from "@/models/seller";
import { Pagination } from "@/models/base-type";


const endPointBaseURL = `dashboard`;

const addAgent = async (requestBody: ISellerSignupModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`${endPointBaseURL}/`, requestBody);

const updateAgent = async (id: number, requestBody: ISellerSignupModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/${id}`, requestBody);

const getAllAgent = async (
    search: string,
    status: string,
    pagination: Pagination
): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${status ? `&status=${status}` : ""}`);

const updateAgentStatus = async (id: number, requestBody: ResellerStatus): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/update-status/${id}`, requestBody);

const deleteAgent = async (id: number): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.delete<ApiResponseModel<any>>(`${endPointBaseURL}/${id}`);

const getCountryAgent = async (): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}/get-country-agent`);

export default {
    addAgent,
    updateAgent,
    getAllAgent,
    updateAgentStatus,
    deleteAgent,
    getCountryAgent
};