import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const todosApi = createApi({
    reducerPath: "todosApi",
    baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/auth/" }),
    endpoints: (builder) => ({
        getTodos: builder.query({
            query: (user) => ({
                url: `users/${user.id}/todos`,
                method: "GET",
                headers: {
                    Authorization: `Bearer ${user.token}`,
                    "Content-Type": "application/json",
                },
            }),
        }),
    }),
});

export const { useGetTodosQuery } = todosApi;
