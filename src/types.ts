export interface UserInfo {
    name: string;
    password: string;
    email: string;
}

export interface Todo {
    id: number,
    todo: string,
    completed: boolean,
    userId: number,
}
