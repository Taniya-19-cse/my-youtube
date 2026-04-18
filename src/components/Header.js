import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { useEffect, useState } from "react";
import { jsxs } from "react/jsx-runtime";
import {youtube_search_api} from '../utils/constants'
import { cacheResults } from "../utils/searchSlice";

function Header() {
  const [searchQuery,setSerachQuery]=useState("");
  const [suggestions,setSuggestions]=useState([]);
  const [showSuggestions,setShowSuggestions]=useState(false);
  const dispatch=useDispatch();
  const searchCache=useSelector((store)=> store.search);
  const toggleMenuHandler=()=>{
    dispatch(toggleMenu());
  };
  useEffect(() => {
  const handleScroll = () => {
    setShowSuggestions(false);
  };

  // Add listener when component mounts
  window.addEventListener("scroll", handleScroll);

  // Clean up listener when component unmounts
  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  useEffect(()=>{
    const timer= setTimeout(()=>{
      if(searchCache[searchQuery])
      {
        setSuggestions(searchCache[searchQuery]);
      }else{
          getSearchSuggestion();
      }
      
    },200);
  return()=>{
    clearTimeout(timer);
  }
  },[searchQuery])
  async function getSearchSuggestion()
  {
    try{
      const data = await fetch(youtube_search_api+searchQuery);
    const result= await data.json();
    setSuggestions(result[1]);
    // console.log("api call",searchQuery);
    // update cache
    dispatch(cacheResults({
      [searchQuery]:result[1],
    }));
    }catch(err)
    {
      console.error("Search API error ",err);
    }
    
  }
  return (
    <div className="grid grid-flow-col p-5 shadow-lg">
      <div className="flex col-span-1"   >
        <img
      onClick={()=> toggleMenuHandler() }
       className="h-8 cursor-pointer"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/1280px-Hamburger_icon.svg.png"
          alt="Menu"
        />
        <img
        className="h-8 mx-2"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Logo_of_YouTube_%282015-2017%29.svg/3840px-Logo_of_YouTube_%282015-2017%29.svg.png"
          alt="youtube-logo"
        />
      </div>
      {/* <div className=" flex col-span-10 px-10">
        <input type="text"  className="w-1/2  border border-gray-400 p-2 rounded-l-full"
         value={searchQuery} onChange={(e)=>{setSerachQuery(e.target.value)}} onFocus={()=>setShowSuggestions(true)} onBlur={()=>{setShowSuggestions(false)}}/>
        <button className="border border-gray-400 py-2 px-5 bg-gray-100 rounded-r-full">🔎</button>
      </div>
      { showSuggestions && ( 
        <div className="fixed bg-white py-2 px-2 w-[37rem] shadow-lg"> 
        <ul>
          
          { 
            suggestions.map((s)=>{
              <li key={s} className="py-2 px-3 shadow-sm hover:bg-gray-100">🔎{s}</li>
            })
             }
        </ul>
      </div>)}
      {/* Wrapping input and suggestions together */}
      <div className="col-span-10 px-10 relative">
        <div className="flex">
          <input
            type="text"
            className="w-1/2 border border-gray-400 p-2 rounded-l-full px-5"
            value={searchQuery}
            onChange={(e) => setSerachQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
          />
          <button className="border border-gray-400 py-2 px-5 bg-gray-100 rounded-r-full">
            🔎
          </button>
        </div> 

        {/* Fixed Suggestions UI */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute bg-white py-2 px-2 w-[34rem] shadow-lg rounded-lg border border-gray-100 mt-1">
            <ul>
              {suggestions.map((s) => (
                <li key={s} className="py-2 px-3 shadow-sm hover:bg-gray-100 cursor-default">
                  🔎 {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div  className="col-span-1">
        <img className="h-8" src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" alt="user-icon" />
      </div>
    </div>
  );
}
export default Header;
