import "../../globals.css"

// react icones 

import { FaMoon } from "react-icons/fa";
import { FaSun } from "react-icons/fa6";

export const Sidebar = () => {

    return (
        <div className="conteiner-sidebar">
            <nav className="nav-sidebar">
                <ul className="ul-sidebar">
                    <li className="li-sidebar">DashBoard</li>
                    <li className="li-sidebar">Wallet</li>
                    <li className="li-sidebar">Analytics</li>
                </ul>
            </nav>
                <div className="buttons-dark-ligh">
                    <button className="button-dark"><FaSun/></button>
                     <button className="button-light"><FaMoon/></button>
                </div>
        </div>
    )
}