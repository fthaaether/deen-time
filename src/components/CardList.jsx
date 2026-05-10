import CardComp2 from "./CardComp2";
import CardComp from "./CardComp";

export default function CardList({ data, type, children }) {

    return (
        <div className="w-5xl block mx-auto mt-8">
            {children}
            <div className="grid grid-cols-4 gap-3">
                {
                    data.map((item, index) => (
                        type === "home"
                            ? <CardComp key={index} item={item} />
                            : <CardComp2 key={index} item={item} />
                    ))
                }
            </div>
        </div>
    );
}