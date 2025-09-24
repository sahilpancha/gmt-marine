import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IAuthState } from "../state/app-state";
import { ILoginResponseModel } from "@/models/auth";

const initialState: IAuthState = {
    id: "",
    email: "",
    phone_number: "",
    country_code: "",
    role: "",
    token: "",
    first_name: "",
    last_name: "",
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        adminLogin: (state: IAuthState, action: PayloadAction<ILoginResponseModel>) => {
            state.id = action.payload.id ?? "";
            state.email = action.payload.email ?? "";
            state.phone_number = action.payload.phone_number ?? "";
            state.country_code = action.payload.country_code ?? "";
            state.role = action.payload.role ?? "";
            state.token = action.payload.token;
            state.first_name = action.payload.first_name;
            state.last_name = action.payload.last_name;
        },
        adminLogout: () => initialState,
    },
});

export const { adminLogin, adminLogout } =
    authSlice.actions;

export default authSlice.reducer;