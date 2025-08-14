import logo from '../../../assets/images/Air-Atlanta-Logo.svg'
import "./header.scss";
import { useNavigate } from "react-router-dom";
import { auth } from "../../../auth";
import { PrimeReactProvider } from 'primereact/api';
import { Menu } from 'primereact/menu';
import type { MenuItem } from 'primereact/menuitem';
import { useRef } from 'react';


const Header: React.FC = () => {
  const navigate = useNavigate();
  const menuRight = useRef<Menu>(null);
  const menuiItems: MenuItem[] = [
    {
      items: [
        {
          label: 'Logout',
          icon: 'pi pi-sign-out',
          command: () => {
            auth.logout(() => navigate("/login"));
          }
        }
      ]
    }
  ];
  return (
    <header className="header">
      <img className="logo" src={logo} alt="Air Atlanta" />
      <div className="header-profile" onClick={(event) => menuRight.current?.toggle(event)}>
        <i className='pi pi-user'></i>
      </div>
      <PrimeReactProvider>
        <Menu model={menuiItems} popup ref={menuRight} id="popup_menu_right" popupAlignment="right" />
      </PrimeReactProvider>
    </header>
  );
}

export default Header;


