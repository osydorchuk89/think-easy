import { useSearchParams } from "react-router";
import { useForm, type SubmitHandler } from "react-hook-form";

import { BaseButton } from "../../ui/BaseButton";

export const SearchBar = () => {
    const [_, setSearchParams] = useSearchParams();

    const { register, handleSubmit, reset } = useForm<{ query: string }>();

    const onSubmit: SubmitHandler<{ query: string }> = (data) => {
        setSearchParams((searchParams) => {
            searchParams.set("search", data.query);
            return searchParams;
        });
        reset();
    };

    return (
        <div className="flex flex-col justify-between self-center bg-sky-100 rounded-lg shadow-lg overflow-hidden w-full lg:w-1/2">
            <form
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col justify-center gap-4 py-4 px-6"
            >
                <div className="flex gap-4">
                    <input
                        {...register("query", {
                            required: true,
                        })}
                        className="w-full border border-gray-700 rounded-md px-3 py-2 focus:border-orange-900"
                        placeholder="search title or content"
                        type="text"
                    />
                    <BaseButton>Search</BaseButton>
                </div>
            </form>
        </div>
    );
};
