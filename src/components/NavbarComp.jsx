import imgLogo from "../assets/deenicon.png";
import {
    Avatar,
    Dropdown,
    DropdownDivider,
    DropdownHeader,
    DropdownItem,
    Navbar,
    NavbarBrand,
    NavbarCollapse,
    NavbarLink,
    NavbarToggle,
} from "flowbite-react";


export default function NavbarComp() {
    return (
        <Navbar className="fluid rounded-1xl p-4">
            <NavbarBrand href="/">
                <img src={imgLogo} className="mr-3 h-6 sm:h-9" alt="Deen Time Logo" />
                <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Deen Time</span>
            </NavbarBrand>
            <NavbarCollapse>
                <NavbarLink href="#" active>
                    Home
                </NavbarLink>
            </NavbarCollapse>
        </Navbar>
    );
}