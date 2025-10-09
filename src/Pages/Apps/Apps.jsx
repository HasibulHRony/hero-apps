import React, { useState } from 'react';
import useDataload from '../../useDataload';
import ErrorPage from '../ErrorPage/ErrorPage';
import Loading from '../Loading/Loading';
import SingleAppOfApps from '../../Components/SingleAppOfApps/SingleAppOfApps';

const Apps = () => {
    const url = "/appInfo.json"
    const { data, loading, error } = useDataload(url);
    const [searchItems, setSearchItems] = useState('')

    const searchText = searchItems.trim().toLocaleLowerCase()
  const searchedApps = searchText
    ? data.filter(app =>
        app.title.toLocaleLowerCase().includes(searchText)
      )
    : data

  
    if (error) return <ErrorPage message={error}></ErrorPage>
    if (loading) return <Loading></Loading>
    return (
        <div>
            <div className='flex justify-between py-5 items-center'>
        <h1 className='text-3xl font-semibold'>
          All Apps{' '}
          <span className='text-lg text-gray-500'>
            ({searchedApps.length}) Apps Found.
          </span>
        </h1>
        <label className='input'>
          <input
            value={searchItems}
            onChange={e => setSearchItems(e.target.value)}
            type='search'
            placeholder='Search Apps'
          />
        </label>
      </div>
            <div>
                <h1 className='text-center text-3xl font-bold mt-6'>Our All Applications</h1>
                <h3 className='text-center text-lg font-semibold text-gray-500 mt-4'>Explore All Apps on the Market developed by us. We code for Millions</h3>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-12'>
                {
                    searchedApps.length === 0 ?
                        <h1 className='text-center text-3xl font-semibold'>No Apps Founded</h1> :
                        searchedApps.map((app) => <SingleAppOfApps key={app.id} app={app}></SingleAppOfApps>)
                }
            </div>
        </div>
    );
};

export default Apps;