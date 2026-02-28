import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import todosReducer from "./todosSlice";
import { userApi } from "./userApi";
import { todosApi } from "./todosApi";

export const store = configureStore({
    reducer: {
        user: userReducer,
        [userApi.reducerPath]: userApi.reducer,
        todos: todosReducer,
        [todosApi.reducerPath]: todosApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(userApi.middleware, todosApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
