import type { RowProps } from "../quotes/QuotesTable";
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, format } from "date-fns";

type CalendarGridProps = {
    month: Date;
    rows: RowProps[];
    maxEvents?: number;
};

const WEEKDAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export function CalendarGrid(props: CalendarGridProps)
{
    const month = props.month;
    const rows = props.rows;
    const maxEvents = props.maxEvents ?? 3;

    const gridStart = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
    const gridEnd = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

    const eventsByDay: Record<string, RowProps[]> = {};
    for (const row of rows)
    {
        if (!eventsByDay[row.date])
            eventsByDay[row.date] = [];
        eventsByDay[row.date].push(row);
    }

    return (
        <div className="flex flex-col">
            <div className = "grid grid-cols-7">
                {WEEKDAYS.map((name) => (
                    <div key = {name}>{name}</div>
                ))}
            </div>

            <div className = "grid grid-cols-7">

                {days.map((day) => {
                    const iso = format(day, "yyyy-MM-dd");
                    const events = eventsByDay[iso] ?? [];

                    const visibleEvents = events.slice(0, maxEvents);
                    
                    return (
                        <div key = {iso} className = "min-h-28 border border-line p-2">
                            <div>
                                {format(day, "d")}
                            </div>

                            {visibleEvents.map((row) => (
                                <div key = {row.id}>{row.startTime} - {row.clientName}</div>
                            ))}

                            {events.length > maxEvents && (
                                <div>+{events.length - maxEvents} más</div>
                            )}

                        </div>
                    )

                })}

            </div>
        </div>
    )
}