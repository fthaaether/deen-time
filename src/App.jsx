import { useState } from 'react'
import './App.css'
import { Button } from 'flowbite-react'
import { Carousel } from 'flowbite-react'
import carousel1 from './assets/carousel1.jpg'
import carousel2 from './assets/carousel2.jpg'
import carousel3 from './assets/carousel3.jpg'
import carousel4 from './assets/carousel4.jpg'
import carousel5 from './assets/carousel5.jpg'
import CardList from './components/CardList'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { Spinner } from 'flowbite-react'

export default function App() {
  const [cities, setCities] = useState([]); //nyimpan array data kota dari API. Diawali sama [] array kosong karena saat pertama buka halaman data belum ada. 
  const [loading, setLoading] = useState(true);

  // berjalan scara asyncronus
  async function getCities() {

    // try untuk menangani error, jika ada error lanjut ke catch
    try {
      // fetch api, await = tunggu sampe API membalas sebelum lanjut ke baris berikutnya
      const response = await fetch("https://api.myquran.com/v2/sholat/kota/semua"); 
      // cek respon API
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      // mengubah response dari API (berbentuk teks) jadi JSON yang bisa kita akses datanya
      const result = await response.json();

      // karena API mengembalikan semua kota di Indonesia, kita perlu filter manual. kotaPilihan adalah array berisi nama kota yang ingin ditampilkan di Home
      const kotaPilihan = ["KOTA JAKARTA", "KOTA YOGYAKARTA", "KOTA BANDUNG", "KOTA ACEH", "KOTA BOGOR", "KOTA PONTIANAK", "KOTA DENPASAR", "KOTA MAKASSAR", "KOTA SURABAYA"];
      // dibaca dari dalam ke luar:
      const filtered = result.data.filter((kota) =>
        kotaPilihan.some((nama) => kota.lokasi.includes(nama))
      // .some() digunakan untuk mengecek apakah minimal satu elemen dalam array memenuhi kondisi yang diberikan.
      // cek apakah nama kota dari API mengandung kata dari kotaPilihan
      );

      //  menyimpan hasil filter ke state cities supaya tampil di UI
      setCities(filtered);
      setLoading(false);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    getCities(); // manggil function getCities secara otomatis saat pertama kali dibuk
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
    <>
      <div style={{
        height: '500px',
        width: '100%',
        maxWidth: '800px',
        margin: '24px auto',
        marginTop: '50px',
        overflow: 'hidden',
        borderRadius: '12px'
      }}>
        <Carousel slide={true} slideInterval={5000}>
          <img src={carousel1} alt="carousel1" />
          <img src={carousel2} alt="carousel2" />
          <img src={carousel3} alt="carousel3" />
          <img src={carousel4} alt="carousel4" />
          <img src={carousel5} alt="carousel5" />
        </Carousel>
      </div>

      <br />
      <CardList data={cities} type="home">
        <div className="flex justify-between mb-4">
          <h1 className="text-3xl font-bold">Jadwal waktu shalat</h1>
          <Link to="/cities">
            <Button color="success">
              Selengkapnya
            </Button>
          </Link>
        </div>
      </CardList>
    </>
  )
}
