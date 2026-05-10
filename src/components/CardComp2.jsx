import { Card, Button } from "flowbite-react";
import { FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CardComp2({ item }) {
    const navigate = useNavigate();

    return (
        <Card
            className="max-w-sm"
            imgAlt={item.lokasi}
        >
            <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                {item.lokasi}
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400">
                Jadwal waktu shalat di {item.lokasi}
            </p>
            <Button onClick={() => navigate(`/detail/${item.id}/${item.lokasi}`)}>
                <FaCalendarAlt className="mr-2" />
                Lihat Jadwal
            </Button>
        </Card>
    );
}