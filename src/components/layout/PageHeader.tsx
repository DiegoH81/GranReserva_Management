type PageHeaderProps = {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
}

export function PageHeader(props: PageHeaderProps)
{
    const eyebrow = props.eyebrow;
    const title = props.title;
    const subtitle = props.subtitle;
    const action = props.action;

    return (
        <div className="flex justify-between items-end">
            <div className="flex flex-col gap-1">
                {eyebrow && <span className = "text-xs font-bold uppercase tracking-widest text-muted">{eyebrow}</span>}
                <h1 className = "font-serif text-3xl font-semibold">{title}</h1>
                {subtitle && <p className = "text-sm text-muted">{subtitle}</p>}
            </div>

            {action}
        </div>
    )
}