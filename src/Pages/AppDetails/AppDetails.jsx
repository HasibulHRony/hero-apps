import React, { useState } from 'react';
import useDataload from '../../useDataload';
import { Link, useParams } from 'react-router';

import ErrorPage from '../ErrorPage/ErrorPage';
import Loading from '../Loading/Loading';
import { toast, ToastContainer } from 'react-toastify';

const AppDetails = () => {
    const { id } = useParams();
    const [isInstall, setIsInstall] = useState(false)
    const [atStorage, setAtStorage] = useState([])

    const getInstalledOnAndLs = (specificData) => {
        const stored = localStorage.getItem(`${specificData.title}`, atStorage)
        return stored ? JSON.parse(stored) : []
    }

    const updateInstalledOnLs = (specificData) => {
        setIsInstall(true)
        const installedApps = getInstalledOnAndLs(specificData)
        const isDuplicate = installedApps.some((a) => parseInt(a.id) === parseInt(specificData.id))
        if (isDuplicate) {
            toast.warning('this app is already installed')
            return
        }
        const updatedApps = [...installedApps, specificData];
        setAtStorage([updatedApps])
        localStorage.setItem(`${specificData.title}`, JSON.stringify(updatedApps));
        return toast.success("installed successfully!");
    }

    const url = "/appInfo.json"
    const { data, loading, error } = useDataload(url)
    if (error) return <ErrorPage message={error}></ErrorPage>
    if (loading) return <Loading></Loading>

    const matchedData = data.find((d) => d.id === parseInt(id))
    const { image, companyName, description, downloads, ratingAvg, reviews, size, title } = matchedData

    return (
        <div>
            <div className="hero bg-base-200">
                <div className="hero-content flex-col lg:flex-row">
                    <img
                        src={image}
                        className="max-w-sm rounded-lg shadow-2xl items-start"
                    />
                    <div>
                        <div className='bg-white p-2 shadow-sm my-2'>
                            <h1 className="text-3xl font-bold">{title}</h1>
                            <p>Delivered by: {companyName}</p>
                        </div>
                        <div className='bg-white p-2 my-y shadow-sm text-lg font-semibold'>
                            <div>Total Downloaded: {downloads}</div>
                            <div>Average ratings: {ratingAvg}</div>
                            <div>Total reviews: {reviews}</div>
                            <div>App size: {size}</div>
                        </div>
                        <div className='p-2 bg-white shadow-sm my-2'><span className='text-xl font-semibold'>Description:</span>
                            {description}
                        </div>

                    </div>
                </div>
            </div>
            <div className='my-4 flex justify-end items-end gap-2'>
                <button className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-xl text-white flex justify-right items-center gap-4"><Link to={"/apps"}>Go Back</Link></button>
                <button onClick={() => updateInstalledOnLs(matchedData)} className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-xl text-white flex justify-right items-center gap-4">{isInstall ? "Installed" : "Install It"}</button>
            </div>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default AppDetails;