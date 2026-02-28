import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { UserInfo } from "../types";

export const userApi = createApi({
    reducerPath: "usersApi",
    baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }),
    endpoints: (builder) => ({
        signup: builder.mutation({
            query: (user: UserInfo) => ({
                url: "users/add",
                method: "POST",
                body: user,
            }),
        }),
        signin: builder.mutation({
            query: (user) => ({
                url: "auth/login",
                method: "POST",
                headers: {
                    'Content-Type': "application/json",
                },
                body: user, 
            }) 
        }) 
    }),
});

export const { useSignupMutation, useSigninMutation } = userApi;
