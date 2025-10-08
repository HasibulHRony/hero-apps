import React from 'react';
import useDataload from '../../useDataload';
import ErrorPage from '../ErrorPage/ErrorPage';
import Loading from '../Loading/Loading';
import SingleAppOfApps from '../../Components/SingleAppOfApps/SingleAppOfApps';

const Apps = () => {
    const url = "/appInfo.json"
    const { data, loading, error } = useDataload(url);


    console.log(data, loading, error)
    if (error) return <ErrorPage message={error}></ErrorPage>
    if (loading) return <Loading></Loading>
    return (
        <div>
            <div>
                <h1 className='text-center text-3xl font-bold mt-6'>Our All Applications</h1>
                <h3 className='text-center text-lg font-semibold text-gray-500 mt-4'>Explore All Apps on the Market developed by us. We code for Millions</h3>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-12'>
                {
                    data.length === 0 ?
                        <h1>No data AvailAble</h1> :
                        data.map((app) => <SingleAppOfApps key={app.id} app={app}></SingleAppOfApps>)
                }
            </div>
        </div>
    );
};

export default Apps;