import { TextInput } from "flowbite-react";
import { IoSearch } from "react-icons/io5";

export default function SearchComp({ onKeyUpAction }) {
    return (
        <div className="w-4xl">
            <TextInput
                id="search"
                type="text"
                icon={IoSearch}
                placeholder="Cari kota atau kabupaten..."
                onKeyUp={onKeyUpAction}
            />
        </div>
    );
}