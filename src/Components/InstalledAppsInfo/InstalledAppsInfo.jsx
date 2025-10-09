import React from 'react';

const InstalledAppsInfo = ({ lsApp, removedFromLs }) => {
    const info = lsApp.value[0]
    // console.log(info)
    const { image, title, id } = info
    // console.log(image, title, id)
    return (
        <div className='m-4 p-4 bg-gray-200 shadow-lg h-28 flex justify-between items-center'>
            <div>
                <img src={image} className='w-24 h-12' />
                <p className='font-semibold'>{title}</p>
            </div>
            <div>
                <span className='cursor-pointer' onClick={()=>removedFromLs(id)}>❌</span>
            </div>
        </div>
    );
};

export default InstalledAppsInfo;