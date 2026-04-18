import React, { useEffect, useState } from 'react'
import {youtube_api_key} from '../utils/constants'
import VideoCard from './VideoCard';
import { Link } from 'react-router';
const VideoContainer = () => {
  const [videos,setVideos]=useState([]);
  useEffect(()=>{
     async function getVideos(){
      const data = await fetch(youtube_api_key);
      const result = await data.json();
      setVideos(result.items);
      // console.log(result.items);
     }
     getVideos();
  },[])
  return (
    <div className='flex flex-wrap'>
      {
        videos.map((video)=>
        (
         <Link key={video.id} to={"/watch?v="+video.id}> <VideoCard  info={video}/></Link>
        ))
      }
      

    
      
    </div>
  )
}

export default VideoContainer
