import { Outlet } from 'react-router-dom';
import Header from '../../components/Header/Header.jsx'; 
import Footer from '../../components/Footer/footer.jsx'; 

const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
  

      <main className="flex-grow container mx-auto ">
        <Outlet />
      </main>


    </div>
  );
};

export default PublicLayout;
