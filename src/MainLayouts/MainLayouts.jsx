import React from 'react';
import NavBar from '../Components/NavBar/NavBar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer/Footer';
import { useNavigation } from 'react-router';
import Loading from '../Pages/Loading/Loading';

const MainLayouts = () => {
    const navigation = useNavigation()
    return (
        <div className='max-w-[1280px] mx-auto'>
            <NavBar></NavBar>
            <main className='min-h-[calc(100vh-140px)] px-8'>
                {
                    navigation.state === "loading" && <Loading></Loading>
                }                
                <Outlet></Outlet>           
            </main>
            <Footer></Footer>
        </div>
    );
};

export default MainLayouts;