import {Header} from "../components/headerComponent/header/Header.tsx";
import {Outlet} from "react-router-dom";
import './MainLayout.css'

export const MainLayout = () => {
    return (
        <div>
            <Header/>
            <Outlet/>
        </div>
    );
};