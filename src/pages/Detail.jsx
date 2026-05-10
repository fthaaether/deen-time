import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Spinner } from "flowbite-react";

export default function Detail() {
    const { id, lokasi } = useParams(); // ngambil nilai id dan lokasi
    const today = new Date(); // mengambil tanggal hari ini
    // .toISOString() ngubah tanggal menjadi format string
    // .split("T") motong string jadi 2 bagian berdasarkan huruf "T", hasilnya jadi array
    // [0] ngambil elemen pertama dari array (index 0)
    const todayStr = today.toISOString().split("T")[0]; // ubah tanggal jadi format "2026-03-09" biar bisa dibandingin dsama item.date dari API

    const [jadwal, setJadwal] = useState([]); // simpan array jadwal shalat dari API, diawali array kosong []
    const [loading, setLoading] = useState(true); // spiner

    async function getJadwal() {
        // try untuk menangani error, kalo ada error di try dimasukin ke catch
        try {
            const date = new Date(); //mengambil tanggal hari ini secara otomatis
            const year = date.getFullYear(); // mengambil tahun sekarang
            const month = date.getMonth() + 1; // mengambil bulan sekarang. Ditambah 1 karena JavaScript menghitung bulan mulai dari 0

            const response = await fetch(
                `https://api.myquran.com/v2/sholat/jadwal/${id}/${year}/${month}` //ngirim request ke API dengan id, year, dan month dari kota yang dipilih
            );
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();

            // filter hanya jadwal mulai dari hari ini, hari sebelumnya ga ditampiin
            // item.date >= todayStr : bandingin tanggal, hanya ambil yang sama atau setelah hari ini
            const filtered = result.data.jadwal.filter((item) => item.date >= todayStr);

            setJadwal(filtered);
            setLoading(false);
        } catch (error) {
            console.log(error.message);
        }
    }

    useEffect(() => {
        getJadwal();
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
        <div className="max-w-5xl mx-auto mt-8 px-4">
            <h1 className="text-3xl font-bold mb-6">
                {/* menampilkan nama kota yang diambil dari URL tadi */}
                Jadwal Shalat — {lokasi}
            </h1>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-center border border-gray-200">
                    <thead className="bg-green-600 text-white">
                        <tr>
                            <th className="p-3">Tanggal</th>
                            <th className="p-3">Imsak</th>
                            <th className="p-3">Subuh</th>
                            <th className="p-3">Dhuha</th>
                            <th className="p-3">Dzuhur</th>
                            <th className="p-3">Ashar</th>
                            <th className="p-3">Maghrib</th>
                            <th className="p-3">Isya</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* loop untuk setiap data jadwal, setiap baris tabel diisi dengan data dari item */}
                        {jadwal.map((item, index) => (
                            //React membutuhkan key unik untuk setiap elemen hasil .map()
                            // index : agar react mengenal object yg di looping
                            <tr key={index} className={
                                item.date === todayStr
                                    ? "bg-green-100 font-bold" // highlight baris hari ini
                                    : index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                // index % 2 === 0 → zebra stripe tabel, baris genap putih dan baris ganjil abu-abu supaya lebih mudah dibaca
                            }>
                                <td className="p-3 font-medium">{item.tanggal}</td>
                                <td className="p-3">{item.imsak}</td>
                                <td className="p-3">{item.subuh}</td>
                                <td className="p-3">{item.dhuha}</td>
                                <td className="p-3">{item.dzuhur}</td>
                                <td className="p-3">{item.ashar}</td>
                                <td className="p-3">{item.maghrib}</td>
                                <td className="p-3">{item.isya}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}