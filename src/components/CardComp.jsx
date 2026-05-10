import { Card } from "flowbite-react";

export default function CardComp({ item }) {
    return (
        <Card
            className="max-w-sm"
            imgAlt={item.lokasi}
            
        >
            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {item.lokasi}
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400">
                Jadwal waktu shalat di {item.lokasi}
            </p>
        </Card>
    );
}