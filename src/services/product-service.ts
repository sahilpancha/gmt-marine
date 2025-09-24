/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { IProductModel } from '@/models/product';

const endPointBaseURL = `product`;

const getAllProducts = async (): Promise<AxiosResponse<ApiResponseModel<Array<IProductModel>>>> =>
    httpService.get<ApiResponseModel<Array<IProductModel>>>(`${endPointBaseURL}/getAll`);

const getProductById = async (id: number): Promise<AxiosResponse<ApiResponseModel<IProductModel>>> =>
    httpService.get<ApiResponseModel<IProductModel>>(`${endPointBaseURL}/${id}`);

const addProduct = async (requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}`, requestBody);

const updateProduct = async (id: number, requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`, requestBody);

const deleteProduct = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
};