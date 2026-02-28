import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Todo } from "../types";



export interface TodosState {
    todos: Todo[];
}

const initialState: TodosState = {
    todos: [],
};

export const todosSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        setTodos: (state, action: PayloadAction<TodosState>) => {
            state.todos = action.payload.todos;
        },
    },
});

export const { setTodos } = todosSlice.actions;

export default todosSlice.reducer;
