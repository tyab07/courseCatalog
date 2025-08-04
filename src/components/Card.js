import './Card.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import {FcLike,FcLikePlaceholder} from "react-icons/fc"
import React,{useState} from 'react';
import { toast } from 'react-toastify';
function Card({ course }) {
 const[liked,setLiked] = useState(false);
  function likeHandler()
  {
    if(liked)
    {
      setLiked(false)
      toast.warning(`you Disliked the course: ${course.title}`);
    }
    else{
       setLiked(true);
       toast.success(`you Liked the course: ${course.title}`);
    }
  }
  return (
    <div className='card'>
      <div className='image'>
        <img 
          src={course?.image.url || "https://via.placeholder.com/300"} 
          alt={course?.title || "Course"} 
        />
        <div>
          <button className='likeButton' onClick={likeHandler}>{liked ? (
              <FcLike fontSize="1.75rem" /> 
            ) : (
              <FcLikePlaceholder fontSize="1.75rem" /> 
            )}</button>
        </div>
      </div>
      <div className='heading'>
        <h3>{course?.title}</h3>
      </div>
      <div className='description'>
        <p>{course?.description}</p>
      </div>
    </div>
  )
}

export default Card;