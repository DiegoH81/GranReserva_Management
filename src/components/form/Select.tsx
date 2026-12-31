import type React from "react";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export function Select(props: SelectProps)
{
    return (
        <select
            {...props}
            className = "w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
        />
    );
}