import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface UserState {
    id: string | null;
    token: string | null;
}

const initialState: UserState = localStorage.auth ? JSON.parse(localStorage.auth) : {
    id: null,
    token: null,
};

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<UserState>) => {
            state.id = action.payload.id;
            state.token = action.payload.token;
            localStorage.setItem("auth", JSON.stringify(state));
        },
        logout: (state) => {
            state.id = null;
            state.token = null;
            localStorage.removeItem("auth");
        },
    },
});

export const { setUser, logout } = userSlice.actions;

export default userSlice.reducer;
