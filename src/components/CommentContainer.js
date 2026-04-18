import React from 'react'
const commentsData=[
    {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
              {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
              {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
              {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
              {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
              {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }
        ],
    }
        ],
    }
        ],
    }
        ],
    },  {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    },  {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }
        ],
    },
     {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }
    , {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }, {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
             {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }, {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }
        ],
    }, {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
             {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
             {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
             {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }
        ],
    }
        ],
    },
     {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }
        ],
    }, {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[
             {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }
        ],
    }, {
        name:"Rahul",
        text:"lorem isuss dyido usjjpos sjioaspo",
        replies:[

        ],
    }
]
export const Comment=({data})=>{
    const {name,text,replies}=data;
    return(
        <div className='flex shadow-sm bg-gray-100 rounded-lg my-2'>
            <img src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" alt="user" className='w-12 h-12'/>
            <div className='px-3'>
                <p className='font-bold'>{name}</p>
                <p>{text}</p>
            </div>
        </div>
    )
}
const CommentList=({comments,idx})=>{
    return (
         comments.map((comment,idx)=>(
            <div>
                <Comment key={idx} data={comment}></Comment>
            <div className='pl-5 border border-l-blue-400 ml-5'>
                <CommentList key={idx}  comments={comment.replies}/>
            </div>
        </div>
         )

          ) )
};
const CommentContainer = () => {
  return (
    <div className='m-5 p-2'>
      <h1 className='text-2xl font-bold'>Comments:</h1>
        <CommentList comments={commentsData}/>
      </div>
  )
}

export default CommentContainer