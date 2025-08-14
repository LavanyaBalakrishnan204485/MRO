import "./navigation.scss";
import { PanelMenu } from 'primereact/panelmenu';



const Navigation: React.FC = () => {




  const menuItems = [
    {
      label: 'Upload',
      icon: 'pi pi-home',
      items: [
        {
          label: 'Sample',
        }
      ]
    },
    {
      label: 'User Manuals',
      icon: 'pi pi-users',
      items: [
        {
          label: 'Uploaded Manuals',
        },
        {
          label: 'Deleted Files',
        }
      ]
    },
    {
      label: 'Dashboard',
      icon: 'pi pi-th-large',
    },
    {
      label: 'Activities',
      icon: 'pi pi-cog',
    },
    {
      label: 'Manage',
      icon: 'pi pi-cog',
    },
    {
      label: 'Settings',
      icon: 'pi pi-cog',
    }
  ];


  return (
    <section className="navigation">
      <PanelMenu model={menuItems} />
    </section>
  );
}
export default Navigation;