import { Link } from "react-router-dom";
import "./Navigation.css";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { logout } from "../../redux/userSlice";

export default function Navigation() {
    const user = useAppSelector((state) => state.user);

    const dispatch = useAppDispatch();

    function handleLogout() {
        dispatch(logout());
    }

    return (
        <div>
            {user.id ? (
                <button onClick={handleLogout} className="nav__button">Выйти</button>
            ) : (
                <>
                    <Link to="signup">
                        <button className="nav__button">
                            Зарегистрироваться
                        </button>
                    </Link>
                    <Link to="signin">
                        <button className="nav__button">Войти</button>
                    </Link>
                </>
            )}
            <Link to="todos">
                <button className="nav__button">Список дел</button>
            </Link>
        </div>
    );
}
