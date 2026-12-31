import type React from "react";

type FieldProps = {
    label: string;
    children: React.ReactNode;
    wide?: boolean;
};

export function Field(props: FieldProps)
{
    let className = "flex flex-col gap-1.5 text-sm font-semibold";
    
    if (props.wide)
        className += " col-span-2";

    return (
        <label className = {className}>
            {props.label}
            {props.children}
        </label>
    );
}