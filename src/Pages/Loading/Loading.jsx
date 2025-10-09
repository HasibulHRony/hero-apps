import React from 'react';
import { BounceLoader } from 'react-spinners';

const Loading = () => {
    return (
        <div className='m-[calc(10vh+70px)] text-center mx-auto'>
            <BounceLoader />
        </div>
    );
};

export default Loading;