import { useEffect, useState } from "react";
import { useAppSelector } from "../../redux/hooks";
import { useGetTodosQuery } from "../../redux/todosApi";
import type { Todo } from "../../types";
import { Link, useNavigate } from "react-router-dom";

export default function Todos() {
    const user = useAppSelector((state) => state.user);
    const navigate = useNavigate();

    if (user.id === null) {
        navigate("/signin");
    }

    const [fetchState, setFetchState] = useState<string>("idle");

    const { data, isLoading, isError, isSuccess } = useGetTodosQuery(user);

    return (
        <div>
            <Link to="/"><button style={{width: "100%", marginBlock: "10px"}}>На главную</button></Link>
            {isLoading && <div>Загрузка</div>}
            {isSuccess && (
                <>
                    {data.todos.map((todo: Todo) => (
                        <div
                            key={todo.id}
                            style={{
                                background: `${todo.completed ? "green" : "red"}`,
                                padding: "0.5rem",
                            }}
                        >
                            {todo.todo}
                        </div>
                    ))}
                </>
            )}
            {isError && <div>Ошибка загрузки данных</div>}
        </div>
    );
}
