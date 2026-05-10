import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import CityList from "../pages/CityList";
import Detail from "../pages/Detail";
import Template from "../Template";

// crete broswer router : mendefinisikan semua route/halaman dalam satu tempat
export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        children: [
            { path: "/", element: <App /> },
            { path: "/cities", element: <CityList /> },
            { path: "/detail/:id/:lokasi", element: <Detail /> },
            // : pada id & lokasi = dinamis (nilainya bisa berubah sesuai kota yg di klik)
        ]
    }
])
