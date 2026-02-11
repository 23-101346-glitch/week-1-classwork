import React from 'react';
import './post.css'
const post = () => {
    return ( <>
    <div className='postdiv'>
        <div className='profiledivp'>
            <div className='pfp11'></div>
            <div className='pname'>
                <h1 className='name1'>Albert Flores</h1>
                <div className='datediv'>
                    <h1 className='date'>2d</h1>
                    <div className='dot'></div>
                    <div className='globe'></div>
                </div>
               
            </div>
             <h1 className='dots'>...</h1>
        </div>
        <div className='postimg'></div>
    </div>
    </> );
}
 
export default post;