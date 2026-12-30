
import type { Status } from "../../shared/schemas/Quote";

type StatusBadgeProps = {
    status: Status;
};

export function StatusBadge(props: StatusBadgeProps)
{
    const status = props.status;
    let label = "Borrador";
    let color = "bg-amber-bg text-amber";


     if (status === "confirmed")
    {
        label = "Confirmada";
        color = "bg-blue-bg text-blue";
    }
    else if (status === "completed")
    {
        label = "Completada";
        color = "bg-green-bg text-green";
    }
    else if (status === "cancelled")
    {
        label = "Anulada";
        color = "bg-red-bg text-red";
    }

    return (
        <span className = {`rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}>
            {label}
        </span>
    );
}