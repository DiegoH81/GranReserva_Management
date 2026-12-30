import { properties } from "zod";

type ModalProps = {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
};

export function Modal(props: ModalProps)
{
    const title = props.title;
    const onClose = props.onClose;
    const children = props.children;

    return (
    <div className = "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick = {onClose}>
        <div className = "w-full max-w-lg rounded-[14px] bg-paper p-6 shadow-xl" onClick = {(e) => e.stopPropagation()}>
            <h2 className = "mb-4 font-serif text-xl font-semibold">
                {title}
            </h2>
            {children}
        </div>
    </div>
    )
}