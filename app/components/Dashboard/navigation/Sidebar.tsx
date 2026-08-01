import "../../../globals.css";

// react icones 
import { TbCoinYuanFilled } from "react-icons/tb";
import { TbSmartHome } from "react-icons/tb";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { RiPieChart2Line } from "react-icons/ri";
import { FaMoon } from "react-icons/fa";
import { FaSun } from "react-icons/fa6";


export const Sidebar = () => {

    return (
        <div className="conteiner-sidebar">
            <div className="conteiner-logo">
                <div className="logo-sidebar">
                    <TbCoinYuanFilled className="icon-sidebar"/>
                </div>
                <h4>Finance<br></br>DashBoard</h4>
            </div>
            <nav className="nav-sidebar">
                <ul className="ul-sidebar">
                    <li className="li-sidebar"><TbSmartHome/></li>
                    <li className="li-sidebar"><MdOutlineAccountBalanceWallet/></li>
                    <li className="li-sidebar"><RiPieChart2Line/></li>
                </ul>
            </nav>
                <div className="buttons-dark-light">
                    <button className="button-dark"><FaSun/></button>
                     <button className="button-light"><FaMoon/></button>
                </div>
        </div>
    )
}