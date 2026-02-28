import type { ReactNode } from "react";
import "./Form.css";

type FormProps = {
    onSubmit?(...args: any[]): any;
    children: ReactNode;
} 

export default function Form({ onSubmit = () => {}, children }: FormProps) {
   
    return (
        <form className="form" onSubmit={onSubmit}>
            {children}
        </form>
    );
}
