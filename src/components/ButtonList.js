import React from 'react'
import Button from './Button'
const ButtonList = () => {
  const list=["All","Gaming","Sports","Songs","Live","Cooking","Vlogs","Dramas","News","Technology", 
  // "Programming", 
  // "Podcasts", 
  // "Mantras", 
  // "Recently uploaded", 
  // "Watched", 
  // "New to you"
];
  return (
    // <div className='flex'>
    //   {
    //     list.map((item,index)=>{
    //     return  <Button key={index} name={item}></Button>
    //     })
    //   }
      

      
      
    //    {/* <Button name="Gaming"></Button>
    //     <Button name="Sports"></Button>
    //    <Button name="Songs"></Button>
    //     <Button name="Live"></Button>
    //      <Button name="Cooking"></Button>
    //       <Button name="Vlogs"></Button>
    //        <Button name="Dramas"></Button>
    //  <Button name="News"></Button>   */}
    // </div>
    // <div className=" ">
      <div className="flex"> 
        {/* Mapping through your buttons */}
        {list.map((name, index) => (
          <Button key={index} name={name} />
        ))}
      </div>
    // </div>
  )
}

export default ButtonList