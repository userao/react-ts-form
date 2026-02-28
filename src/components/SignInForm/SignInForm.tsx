import { useForm } from "react-hook-form";
import Form from "../Form/Form";
import Input from "../Input/Input";
import { useSigninMutation } from "../../redux/userApi";
import { setUser } from "../../redux/userSlice";
import { useAppDispatch } from "../../redux/hooks";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface SigninFormData {
    username: string;
    password: string;
}

export default function RegistrationForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const dispatch = useAppDispatch();

    const navigate = useNavigate();

    const [signin, { isLoading, isSuccess, isError }] = useSigninMutation();

    const signinUser = (user: SigninFormData) => {
        signin(user).then(({ data }) => {
            dispatch(setUser({ id: `${data.id}`, token: data.accessToken }));
        });
    };

    useEffect(() => {
        if (isSuccess) {
            navigate("/");
        }
    }, [isSuccess]);

    return (
        <Form
            onSubmit={handleSubmit((data) =>
                signinUser(data as SigninFormData),
            )}
        >
            <h3 className="form__header">Войти</h3>
            <Input
                {...register("username", {
                    required: "Поле обязательно для заполнения",
                })}
                error={errors.username?.message as string}
                label="Имя"
                type="text"
                name="username"
                disabled={isLoading}
            />
            <Input
                {...register("password", {
                    required: "Поле обязательно для заполнения",
                })}
                error={errors.password?.message as string}
                label="Пароль"
                type="password"
                name="password"
                disabled={isLoading}
            />
            <button className="form__submit" type="submit" disabled={isLoading}>
                Войти
            </button>
            {isError && (
                <div style={{ color: "red" }}>Ошибка отправки данных</div>
            )}
        </Form>
    );
}
