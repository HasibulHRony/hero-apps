import React from 'react';
import { Link, useLoaderData } from 'react-router';
import SingleApp from '../../Components/SingleApp/SingleApp';
import hero from '../../assets/hero.png';

const Home = () => {
    const data = useLoaderData()
    const homeData = data.slice(0, 8)
    return (
        <div>

            <div className='my-6'>
                <h1 className='text-5xl text-center font-bold'>We Build <br /> <span className='text-[#632EE3]'>Productive</span> Apps</h1>

                <h3 className='text-center text-gray-500 my-2'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas <br /> into digital experiences that truly make an impact.</h3>

                <div className='flex items-center justify-center gap-4'>
                    <button className='btn btn-primary text-xl font-semibold'><a href="https://play.google.com/apps" target="_blank">Play Store</a></button>
                    <button className='btn btn-primary text-xl font-semibold'><a target="_blank" href="https://www.apple.com/app-store">App Store</a></button>
                </div>

                <div className='mt-6 flex items-center justify-center'>
                    <img src={hero}/>
                </div>
                <div className='py-6  bg-linear-to-r from-[#632EE3] to-[#9F62F2]'>
                    <h3 className='text-white text-2xl font-semibold text-center my-2'>Trusted by Millions, Built for You</h3>
                    <div className='flex flex-col gap-3 md:flex-row justify-evenly my-6'>
                        <div className='flex flex-col items-center'>
                            <p className='text-white item-center font-semibold text-sm'>Total Downloads</p>
                            <p className='text-white item-center font-semibold text-3xl'>29.6 M</p>
                            <p className='text-white item-center font-semibold text-sm'>21% more than last month</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <p className='text-white item-center font-semibold text-sm'>Total Review</p>
                            <p className='text-white item-center font-semibold text-3xl'>906 K</p>
                            <p className='text-white item-center font-semibold text-sm'>41% more than last month</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <p className='text-white item-center font-semibold text-sm'>Active Apps</p>
                            <p className='text-white item-center font-semibold text-3xl'>136 +</p>
                            <p className='text-white item-center font-semibold text-sm'>31 more will launch</p>
                        </div>
                    </div>
                </div>

            </div>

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