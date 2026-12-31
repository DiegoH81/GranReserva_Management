import type React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input(props: InputProps)
{
    return (
        <input
            {...props}
            className = "w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
        />
    );
}