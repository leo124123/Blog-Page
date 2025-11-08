import React, { useState } from 'react';
import { Star, Lock } from "lucide-react";


function Card({ post }) {
  const [starred, setStarred] = useState(post.starred);

  const toggleStar = () => {
    setStarred(prev => !prev);
  };

  return (
      
    <div className='card'>
      <div className='card-image'>
        <img src={post.image} alt={post.title} />
        <div className='card-actions'>
          {post.locked && (
            <button className='btn-icon'>
              <Lock size={16} />
            </button>
          )}
          <button className={`btn-icon ${starred ? 'starred' : ''}`} onClick={toggleStar}>
            <Star size={16} fill={starred ? '#2949d3' : 'none'} stroke={starred ? '#2949d3' : '#333'} />
          </button>
        </div>
      </div>

      <div className='card-content'>
        <div className='card-category'>{post.category}</div>
        <h3 className='card-title'>{post.title}</h3>
        <p className='card-excerpt'>{post.excerpt}</p>

        <div className='card-footer'>
          <span className='card-author'>{post.author}</span>
          <div className='card-meta'>
            <span>{post.date}</span>
            <span>/</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Titulo () { 
    return ( 
        <TextType 
              text={["Everyday Ux", "Your Ux Resource", "Welcome!"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
            />
    )
}

export default Card;
