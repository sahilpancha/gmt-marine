import { IBaseCreateRequest, IBaseUpdateRequest } from "./base-type";

export interface IOrderModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: number;
    order_number?: string;
    sub_total: number;
    discount: number;
    total: number;
    status?: string;
    payment_status?: string;
    production_status?: string;
    confirmation_status?: string;
    grace_period?: number;
    order_items?: IOrderItemModel[];
    user?: any;
    delivery_partner?: string;
    tracking_id?: string;
}

export interface IOrderItemModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: number;
    order_id?: number;
    product_id: number;
    finish_id: number;
    size_id: number;
    quantity: number;
    unit_price: number;
    total_price: number;
    pieces_per_box: number;
    price_per_piece: number;
}

export interface IOrderUpdateModel extends IBaseCreateRequest, IBaseUpdateRequest {
    status?: string;
    payment_status?: string;
    confirmation_status?: string;
    production_status?: string;
    tracking_id?: string;
    grace_period?: string;
}

