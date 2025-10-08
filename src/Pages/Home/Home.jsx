import React from 'react';
import { Link, useLoaderData } from 'react-router';
import SingleApp from '../../Components/SingleApp/SingleApp';

const Home = () => {
    const data = useLoaderData()
    const homeData = data.slice(0, 8)
    console.log(homeData)
    return (
        <div>
            <h1 className='text-center text-3xl font-bold mt-6'>Trending Apps</h1>
            <h3 className='text-center font-semibold text-gray-500 mt-4'>Explore All Trending Apps on the Market developed by us</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 mb-4'>
                {
                    homeData.map((eachData)=><SingleApp key={eachData.id} eachData={eachData}></SingleApp>)
                }
            </div>
            <div className='flex justify-center'>
                <button className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-xl text-white items-center p-4 mb-12"><Link to={'/apps'}>All Apps</Link></button>
            </div>
        </div>
    );
};

export default Home;