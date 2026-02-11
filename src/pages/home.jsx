import React from 'react';
import './home.css';
import Navbt from '../components/navbt';
import '../fonts/ARIAL.TTF'
import Confirm from '../components/confirm';
import Watch from '../components/watch'
import Title from '../components/title'
import Uxui from '../components/uxui'
import Profile from '../components/profile'
import Comment from '../components/comment'
import Post from '../components/post'
import Addfriend from '../components/addfriend'
import Twitch from '../components/twitch'
const Home = () => {
    return ( <>
    <body>
        <nav>
            <div className='logo'></div>
            <div className='navbtdiv'>
                <Navbt />
                <Navbt />
                <Navbt />
                <Navbt />
            </div>
            <div></div>
        </nav>
        <main>
            <div className='div1'>
                   <Confirm />
                    <div className='div2'>
                        <Watch />
                        <Watch />
                        <Watch />
                        <Watch />
                    </div>
                    <div className='title11'>
                          <Title />
                    <div className='divux'>
                        <Uxui />
                        <Uxui />
                        <Uxui />
                        <Uxui />
                    </div>
                    </div>
                  
            </div>
           <div className='divm'>
                <div className='profilesdiv'>
                    <div className='pdiv'>
                        <Profile />
                        <Profile />
                        <Profile />
                        <Profile />
                    </div>
                    
                </div>
                <Comment />
                <Post />
                <Post />
                <Post />
           </div>
           <div className='rightdiv'>
            <Title />
            <Addfriend />
            <Addfriend />
            <div className='lastdiv'>
                <Title />
                <div className='twitchdiv'>
                    <Twitch />
                    <Twitch />
                    <Twitch />
                    <Twitch />
                </div>
            </div>
           </div>
        </main>
    </body>
    </> );
}
 
export default Home;