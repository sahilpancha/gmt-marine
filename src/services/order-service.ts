/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { IOrderModel, IOrderUpdateModel } from '@/models/order';
import { Pagination, SearchResult } from '@/models/base-type';

const endPointBaseURL = `order`;

const createOrder = async (requestBody: IOrderModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}`, requestBody);

const updateOrder = async (id: number, requestBody: IOrderUpdateModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.put<ApiResponseModel<any>>(`${endPointBaseURL}/${id}`, requestBody);

const getAllResellerOrders = async (
    search: string,
    date: string,
    status: string,
    payment_status: string,
    pagination: Pagination,
): Promise<AxiosResponse<ApiResponseModel<SearchResult<IOrderModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IOrderModel>>>(`${endPointBaseURL}/getAllResellerOrder?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${date ? `&date=${date}` : ""}${status ? `&status=${status}` : ""}${payment_status ? `&payment_status=${payment_status}` : ""}`);

const getAllAgentOrders = async (
    search: string,
    date: string,
    status: string,
    payment_status: string,
    pagination: Pagination,
): Promise<AxiosResponse<ApiResponseModel<SearchResult<IOrderModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IOrderModel>>>(`${endPointBaseURL}/getAllAgentOrder?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${date ? `&date=${date}` : ""}${status ? `&status=${status}` : ""}${payment_status ? `&payment_status=${payment_status}` : ""}`);

const getAllAdminOrders = async (
    search: string,
    date: string,
    status: string,
    payment_status: string,
    period: string,
    finish_id: string,
    size_id: string,
    pagination: Pagination,
    confirmation_status?: string,
    production_status?: string,
): Promise<AxiosResponse<ApiResponseModel<SearchResult<IOrderModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IOrderModel>>>(`${endPointBaseURL}/admin-orders?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${confirmation_status ? `&confirmation_status=${confirmation_status}` : ""}${production_status ? `&production_status=${production_status}` : ""}${date ? `&date=${date}` : ""}${status ? `&status=${status}` : ""}${payment_status ? `&payment_status=${payment_status}` : ""}${period ? `&period=${period}` : ""}${finish_id ? `&finish_id=${finish_id}` : ""}${size_id ? `&size_id=${size_id}` : ""}`);

export default {
    createOrder,
    updateOrder,
    getAllResellerOrders,
    getAllAdminOrders,
    getAllAgentOrders
};
