
export interface IBaseCreateRequest {
    createdBy?: number;
    created_at?: Date;
}

export interface IBaseUpdateRequest {
    updatedBy?: number;
    updated_at?: Date;
}

export interface SearchResult<T> {
    results: T[];
    count: number;
    total: number;
}