import React from 'react'

const VideoCard = ({info}) => {
    if (!info) return null;
    // if (!info) return <div className="p-2 m-2 w-72 h-40 bg-gray-200 animate-pulse"></div>;
    const {snippet,statistics}=info;
    const {channelTitle,thumbnails,title}=snippet;
    
  return (
    <div className='p-4 m-4 w-72 shadow-lg '> 
      <img src={thumbnails?.medium?.url} alt="thumbnail" className='rounded-lg' />
      <ul>
        <li className='font-bold py-2'>{title}</li>
        <li>{channelTitle}</li>
        <li>{statistics?.viewCount}</li>
      </ul>
      
    </div>
  )
}

export default VideoCard