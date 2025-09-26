/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { IFinishModel } from '@/models/finish';

const endPointBaseURL = `finish`;

const getAllFinishes = async (): Promise<AxiosResponse<ApiResponseModel<Array<IFinishModel>>>> =>
    httpService.get<ApiResponseModel<Array<IFinishModel>>>(`${endPointBaseURL}/getAll`);

const getFinishById = async (id: number): Promise<AxiosResponse<ApiResponseModel<IFinishModel>>> =>
    httpService.get<ApiResponseModel<IFinishModel>>(`${endPointBaseURL}/${id}`);

const addFinish = async (requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}`, requestBody);

const updateFinish = async (id: number, requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`, requestBody);

const deleteFinish = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllFinishes,
    getFinishById,
    addFinish,
    updateFinish,
    deleteFinish,
};