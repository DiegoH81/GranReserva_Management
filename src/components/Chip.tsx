import type React from "react";

type ChipProps = {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
};

export function Chip(props: ChipProps)
{
    const active = props.active;
    const onClick = props.onClick;
    const children = props.children;

    let color = "border border-line bg-paper text-ink hover:bg-cream";
    if (active)
        color = "border border-wine-dark bg-wine-dark text-white";

    return (
        <button
            type = "button"
            onClick = {onClick}
            className = {`rounded-full px-3 py-1.5 text-xs ${color}`}
        >
            {children}
        </button>
    );
}