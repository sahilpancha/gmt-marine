/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { IProductModel } from '@/models/product';
import { Pagination } from '@/models/base-type';
import { pulls } from '@/utils/constant';

const endPointBaseURL = `price-list`;

const getAllPriceLists = async (search: string,
    pagination: Pagination): Promise<AxiosResponse<ApiResponseModel<Array<any>>>> =>
    httpService.get<ApiResponseModel<Array<IProductModel>>>(`${endPointBaseURL}?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${status ? `&status=${status}` : ""}`);

const getPriceListById = async (id: number): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<IProductModel>>(`${endPointBaseURL}/${id}`);

const addPriceList = async (requestBody: any): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}`, requestBody);

const updatePriceList = async (id: number, requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`, requestBody);

const deletePriceList = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);


const getPriceListDetails = (id: number) => {
    // Simulate slug lookup (slug is name in lowercase)
    return pulls.find((p) => p.id === id);
};

export default {
    getAllPriceLists,
    getPriceListById,
    addPriceList,
    updatePriceList,
    deletePriceList,
    getPriceListDetails
};