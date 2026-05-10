import { useState, useEffect } from "react";
import CardList from "../components/CardList";
import { Spinner } from "flowbite-react";
import SearchComp from "../components/SearchComp";

export default function CityList() {
    // menyimpan array data kota dari API, diawali array kosong []
    const [cities, setCities] = useState([]);
    const [loading, setLoading] = useState(true); // spiner
    const [searchTitle, setSearchTitle] = useState(""); // hasil search

    async function getCities() {
        try {
            // fetch semua kota dari API lalu simpan ke state (bedanya disini tidak ada filter city)
            const response = await fetch("https://api.myquran.com/v2/sholat/kota/semua");
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const result = await response.json();
            setCities(result.data);
            setLoading(false);
        } catch (error) {
            console.log(error.message);
        }
    }

    // function search : setiap user mengetik
    async function processSearch(event) {
        // menyimpan teks ke state searchTitle
        setSearchTitle(event.target.value);

        //  mengambil teks yang sedang diketik user
        if (event.target.value === "") {
            getCities();
            // jika inputann kosong ditampilin semua kota getCities()
        } else {
            // kalo ga kosong masukin ke try
            try {
                const response = await fetch(
                    `https://api.myquran.com/v2/sholat/kota/cari/${event.target.value}`
                );
                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                }
                const result = await response.json();
                // kalau kota tidak ditemukan API return undefined
                setCities(result.data || []); // || [] mencegah error dengan menggantinya jadi array kosong
            } catch (error) {
                console.log(error.message);
            }
        }
    }

    useEffect(() => { //memanggil getCities() secara otomatis saat halaman pertama kali dibuka. [] artinya hanya dijalankan sekali
        getCities();
    }, [])

    if (loading) {
        return (
            <div className="flex justify-center mt-20">
                <Spinner aria-label="Loading..." />
                Sedang mengambil data...
            </div>
        )
    }

    return (
        // mengirim data kota ke CardList untuk ditampilkan sebagai grid kartu
        <CardList data={cities} type="city"> 
            <div className="flex flex-col mb-4 mt-8 px-4 gap-3">
                <h1 className="text-3xl font-bold">Daftar Kota/Kabupaten</h1>
                {/* ngirim fungsi processSearch ke SearchComp sebagai props, biartiap kali user ngetik di search, fungsi processSearch dipanggil */}
                <SearchComp onKeyUpAction={processSearch} /> 
            </div>
        </CardList>
    );
}