import { CloseIcon } from "../../ui/CloseIcon";

interface FilterTagsProps {
    filter: string;
    onRemoveFilter: () => void;
}

export const PostFilterTag = ({ filter, onRemoveFilter }: FilterTagsProps) => {
    return (
        <div className="w-fit self-center flex flex-row justify-center gap-4 px-4 py-2 rounded-lg bg-orange-300">
            <span className="text-orange-950 text-xl text-center">
                {filter}
            </span>
            <CloseIcon handleClick={onRemoveFilter} />
        </div>
    );
};
