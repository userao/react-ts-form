import { useForm } from "react-hook-form";
import Form from "../Form/Form";
import Input from "../Input/Input";
import "./RegistrationForm.css";
import { useSignupMutation } from "../../redux/userApi";
import type { UserInfo } from "../../types";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function RegistrationForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const navigate = useNavigate();
    const [signup, { isLoading, isSuccess, isError }] = useSignupMutation();

    function signupUser(user: UserInfo) {
        signup(user);
    }

    useEffect(() => {
        if (isSuccess) {
            setTimeout(() => navigate("/signin"), 2000);
        }
    }, [isSuccess]);

    return (
        <Form onSubmit={handleSubmit((data) => signupUser(data as UserInfo))}>
            {isSuccess ? (
                <div>Спасибо за регистрацию!</div>
            ) : (
                <>
                    <h3 className="form__header">Зарегистрироваться</h3>
                    <Input
                        {...register("name", {
                            required: "Поле обязательно для заполнения",
                            minLength: {
                                value: 2,
                                message: "Минимум 2 символа",
                            },
                            pattern: {
                                value: /^[A-Za-z]+$/,
                                message: "Только буквы",
                            },
                        })}
                        error={errors.name?.message as string}
                        label="Имя"
                        type="text"
                        name="name"
                        disabled={isLoading}
                    />
                    <Input
                        {...register("email", {
                            required: "Поле обязательно для заполнения",
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: "Некорректный адрес",
                            },
                        })}
                        error={errors.email?.message as string}
                        label="Почта"
                        type="email"
                        name="email"
                        disabled={isLoading}
                    />
                    <Input
                        {...register("password", {
                            required: "Поле обязательно для заполнения",
                            minLength: {
                                value: 6,
                                message: "Минимум 6 символов",
                            },
                        })}
                        error={errors.password?.message as string}
                        label="Пароль"
                        type="password"
                        name="password"
                        disabled={isLoading}
                    />
                    <button
                        className="form__submit"
                        type="submit"
                        disabled={isLoading}
                    >
                        Зарегистрироваться
                    </button>
                    {isError && (
                        <div style={{ color: "red" }}>
                            Ошибка отправки данных
                        </div>
                    )}
                </>
            )}
        </Form>
    );
}
