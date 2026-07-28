import "../../globals.css"

// react icones 
import { GoHomeFill } from "react-icons/go";
import { IoWallet } from "react-icons/io5";
import { FaMoon } from "react-icons/fa";
import { FaSun } from "react-icons/fa6";

export const Sidebar = () => {

    return (
        <div className="conteiner-sidebar">
                <ul>
                    <li className="mb-2">
                        <a href="#" className="hover:text-gray-400"><GoHomeFill/></a>
                    </li>
                    <li className="mb-2">
                        <a href="#" className="hover:text-gray-400"><IoWallet/></a>
                    </li>
                    <li className="mb-2">
                        <a href="#" className="hover:text-gray-400">Settings</a>
                    </li>
                </ul>
                <div className="buttons-dark-ligh">
                    <button className="button-dark"><FaSun/></button>
                     <button className="button-ligh"><FaMoon/></button>
                </div>
        </div>
    )
}