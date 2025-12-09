/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { IProductModel } from '@/models/product';
import { Pagination } from '@/models/base-type';
import { pulls } from '@/utils/constant';

const endPointBaseURL = `product`;

const getAllProducts = async (search: string, 
    pagination: Pagination, country?: string,): Promise<AxiosResponse<ApiResponseModel<Array<any>>>> =>
    httpService.get<ApiResponseModel<Array<IProductModel>>>(`${endPointBaseURL}/getAll?limit=${pagination?.limit ?? 10}&page=${pagination?.page ?? 1}${search ? `&search=${search}` : ""}${status ? `&status=${status}` : ""}${country ? `&country=${country}`: ``}`);

const getProductById = async (id: number): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.get<ApiResponseModel<IProductModel>>(`${endPointBaseURL}/${id}`);

const addProduct = async (requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}`, requestBody);

const updateProduct = async (id: number, requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`, requestBody);

const deleteProduct = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);


const getProductDetails = (id: number) => {
    // Simulate slug lookup (slug is name in lowercase)
    return pulls.find((p) => p.id === id);
};

export default {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductDetails
};