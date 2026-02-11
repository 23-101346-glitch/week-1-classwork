import React from 'react';
import './addfriend.css';

const addfriend = () => {
    return ( <>
    <div className='adddiv'>
       <div className='parent'>
            <div className='profile2div'>
                <div className='friendpfp'></div>
                <h1 className='hawakins'>Guy Hawkins</h1>
            </div>
            <h1 className='four'>4H</h1>
       </div>
       <div className='btdiv'>
        <button className='confirmbt'>confirm</button>
        <button className='deletebt'>Delete</button>
       </div>
    </div>
    </> );
}
 
export default addfriend;