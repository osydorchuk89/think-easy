interface BaseButtonProps {
    children: React.ReactNode;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const BaseButton = (props: BaseButtonProps) => {
    return (
        <button
            className="text-xl text-orange-50  bg-orange-700 hover:bg-orange-900 rounded-lg px-4 py-2 cursor-pointer"
            onClick={props.onClick}
        >
            {props.children}
        </button>
    );
};
