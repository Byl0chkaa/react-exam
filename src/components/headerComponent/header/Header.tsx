import {UserInfo} from "../userInfo/UserInfo.tsx";
import {HeaderSearchBox} from "./HeaderSearchBox.tsx";
import './header.css'

export const Header = () => {
    return (
        <div className="header-content">
            <div className="logo">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                    <g id="SVGRepo_iconCarrier">
                        <path
                            d="M3 12L3 18.9671C3 21.2763 5.53435 22.736 7.59662 21.6145L10.7996 19.8727M3 8L3 5.0329C3 2.72368 5.53435 1.26402 7.59661 2.38548L20.4086 9.35258C22.5305 10.5065 22.5305 13.4935 20.4086 14.6474L14.0026 18.131"
                            stroke="#b4eff3" stroke-width="1.5" stroke-linecap="round"></path>
                    </g>
                </svg>
                <h1>Nexify</h1>
            </div>
            <div className={'nav-links'}>
                <nav>
                    <ul className="nav-list">
                        <li><a href="#">Genre</a></li>
                        <li><a href="#">Country</a></li>
                        <li><a href="#">TV</a></li>
                        <li><a href="#">Anime</a></li>
                    </ul>
                </nav>
            </div>
            <HeaderSearchBox/>
            <UserInfo/>
        </div>
    );
};
