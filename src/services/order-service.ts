/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { IOrderModel } from '@/models/order';

const endPointBaseURL = `order`;

const createOrder = async (requestBody: IOrderModel): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}`, requestBody);

const getAllResellerOrders = async (): Promise<AxiosResponse<ApiResponseModel<Array<IOrderModel>>>> =>
    httpService.get<ApiResponseModel<Array<IOrderModel>>>(`${endPointBaseURL}/getAllResellerOrder`);

export default {
    createOrder,
    getAllResellerOrders
};
