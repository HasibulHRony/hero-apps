import React from 'react';
import iconDownloads from '../../assets/icon-downloads.png'
import iconRatings from '../../assets/icon-ratings.png'

const SingleApp = ({ eachData }) => {
    const { image, title, downloads, ratings } = eachData
    const [, , , , highestRatings] = ratings
    const hightRatingsCount = highestRatings.count 
    console.log(image, title, downloads, hightRatingsCount)
    
    return (
        <div className="card bg-base-300 shadow-sm flex flex-col justify-between">
            <figure className='h-[180px] p-12'>
                <img
                    src={image} />
            </figure>
            <div className="card-body">
                <h2 className="card-title h-[48px] items-start">{title}</h2>
                <div className='flex justify-between'>
                    <span className='rounded-2xl px-4 py-2 gap-2 flex items-center justify-center bg-red-300'><img className='w-6 h-6' src={iconDownloads}></img><span>{downloads}</span></span>
                    <span className='rounded-2xl px-4 py-2 gap-2 flex items-center justify-center bg-green-300'><img className='w-6 h-6' src={iconRatings}></img><span>{hightRatingsCount}</span></span>
                </div>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Install</button>
                </div>
            </div>
        </div>
    );
};

export default SingleApp;