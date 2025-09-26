/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { ISizeModel } from '@/models/size';

const endPointBaseURL = `size`;

const getAllSizes = async (filter: any): Promise<AxiosResponse<ApiResponseModel<Array<ISizeModel>>>> =>
    httpService.get<ApiResponseModel<Array<ISizeModel>>>(`${endPointBaseURL}/getAll?${filter?.product_id ? `product_id=${filter?.product_id}` : ''}`);

const getSizeById = async (id: number): Promise<AxiosResponse<ApiResponseModel<ISizeModel>>> =>
    httpService.get<ApiResponseModel<ISizeModel>>(`${endPointBaseURL}/${id}`);

const addSize = async (requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}`, requestBody);

const updateSize = async (id: number, requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`, requestBody);

const deleteSize = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllSizes,
    getSizeById,
    addSize,
    updateSize,
    deleteSize,
};