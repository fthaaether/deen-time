import { Outlet } from "react-router-dom";
import NavbarComp from "./components/NavBarComp";

export default function Template() {
    return (
        <>
            <NavbarComp />
            {/* menentukan tempat untuk konten dinamis */}
            <Outlet />
            {/* sebagai placeholder tempat halaman child ditampilkan. Kalau gapake Outlet, halaman gabisa muncul */}
        </>
    );
}
