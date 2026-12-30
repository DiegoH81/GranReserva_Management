import type React from "react";

type PanelProps = {
    children?: React.ReactNode;
    className?: string;
};


export function Panel(props: PanelProps)
{
    const children = props.children;
    const className = props.className ?? "";

    return (
        <div className = {`rounded-[14px] border border-line bg-paper shadow-sm ${className}`}>
            {children}
        </div>
    );
}