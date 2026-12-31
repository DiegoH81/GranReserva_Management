import type React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input(props: InputProps)
{
    return (
        <input
            {...props}
            className = "rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
        />
    );
}