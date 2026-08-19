import React from 'react'
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import { FaComment } from "react-icons/fa";
import { FaShare } from "react-icons/fa";


const Post = ({data, bgColor, color}) => {
  return (
    <>
      <div className="post-container" style={{backgroundColor: `${bgColor}`, color:`${color}`}}>
      <div className="first">
      <div className="person">
          <div className="user">
            <div className="user-img">
             <img src={data.pImg}/>
            </div>
            <div className="user-text">
              <h3>{data.userName}</h3>
              <p>{data.title}</p>
            </div>
          </div>
        </div>

        <div className="dot"><BsThreeDotsVertical /></div>
      </div>
      
        <p>{data.description}</p>
        <div className="post-img">
          <img src={data.mImg}/>
        </div>
        <div className="engage">
          <div className="like"><FaHeart /> {data.like} </div>
          <div className="comment"><FaComment />{data.comment}</div>
          <div className="share"><FaShare /> {data.share}</div>
        </div>
      </div>
    </>
  )
}

export default Post