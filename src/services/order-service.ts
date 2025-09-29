/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { IOrderModel } from '@/models/order';
import { Pagination, SearchResult } from '@/models/base-type';

const endPointBaseURL = `order`;

const createOrder = async (requestBody: IOrderModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}`, requestBody);

const getAllResellerOrders = async (
    search: string,
    date: string,
    status: string,
    payment_status: string,
    pagination: Pagination,
): Promise<AxiosResponse<ApiResponseModel<SearchResult<IOrderModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IOrderModel>>>(`${endPointBaseURL}/getAllResellerOrder?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${date ? `&date=${date}` : ""}${status ? `&status=${status}` : ""}${payment_status ? `&payment_status=${payment_status}` : ""}`);

export default {
    createOrder,
    getAllResellerOrders
};
