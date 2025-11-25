/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from "axios";
import { ApiResponseModel } from "./api";
import httpService from "./http-service";
import { Pagination } from "@/models/base-type";
import { ResellerStatus } from "@/models/seller";

const endPointBaseURL = `admin`;

const getDashboardData = async (): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}/dashboard`);

// User Management Functions
const getAllUsers = async (
    search: string,
    status: string,
    pagination: Pagination, 
    userType: string
): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}/users?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${status ? `&status=${status}` : ""}${userType ? `&userType=${userType}` : ""}`);

const getUserById = async (id: number): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<any>>(`${endPointBaseURL}/users/${id}`);

const addUser = async (requestBody: any): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}/users`, requestBody);

const updateUser = async (id: number, requestBody: any): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/users/${id}`, requestBody);

const updateUserStatus = async (id: number, requestBody: ResellerStatus): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/users/update-status/${id}`, requestBody);

const deleteUser = async (id: number): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.delete<ApiResponseModel<any>>(`${endPointBaseURL}/users/${id}`);

export default {
    getDashboardData,
    getAllUsers,
    getUserById,
    addUser,
    updateUser,
    updateUserStatus,
    deleteUser
};