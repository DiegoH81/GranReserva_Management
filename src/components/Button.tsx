import type React from "react";

type ButtonProps = {
    variant?: "primary" | "default";
    type?: "button" | "submit";
    children: React.ReactNode;
    onClick?: () => void;
};


export function Button(props: ButtonProps)
{
    const variant = props.variant;
    const children = props.children;
    const onClick = props.onClick;
    
    let color = "border border-line bg-paper text-ink hover:bg-cream";
    if (variant === "primary")
        color = "bg-wine text-white hover:bg-wine-dark";

    return (
        <button
            className = {`rounded-[9px] px-4 py-2.5 text-sm font-semibold ${color}`}
            onClick = {onClick}>
            {children}
        </button>
    )
}