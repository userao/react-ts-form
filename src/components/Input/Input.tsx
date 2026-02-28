import { useState } from "react";
import { type UseFormRegisterReturn } from "react-hook-form";
import "./Input.css";

type InputProps = {
    type: "email" | "text" | "date" | "password";
    label: string;
    name: string;
    error: string | undefined;
    disabled: boolean;
} & UseFormRegisterReturn;

export default function Input(props: InputProps) {
    const [isTopLable, setIsTopLable] = useState(false);

    function handleFocus(e: React.FocusEvent): void {
        setIsTopLable(true);
    }

    return (
        <label className="input__label">
            <input
                {...props}
                onFocus={handleFocus}
                type={props.type}
                name={props.name}
                className="input"
                disabled={props.disabled}
            />
            <p className={`input__label-text ${isTopLable ? "top" : ""}`}>
                {props.label}
            </p>
            {props.error && <div className="input__error">{props.error}</div>}
        </label>
    );
}
