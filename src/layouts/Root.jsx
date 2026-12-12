
import Header from '../pages/Header/Header';
import Footer from '../pages/Footer/Footer';
import { Outlet } from 'react-router';

  

const Root = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;