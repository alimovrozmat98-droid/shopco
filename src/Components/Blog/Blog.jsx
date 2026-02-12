import React from 'react'
import './Blog.css'
import blogimg1 from './images/blog-1.png'
import blogimg2 from './images/blog-2.png'
import blogimg3 from './images/blog-3.png'
import blogimg4 from './images/blog-4.png'
import blogimg5 from './images/blog-5.png'

const Blog = () => {
  const images = [blogimg1, blogimg2, blogimg3, blogimg4, blogimg5];

  return (
    <div className="blog">
      <div className="container">
        <div className="blog__slider">
          <div className="blog__track">
            {images.concat(images).map((img, index) => (
              <img key={index} height={35} src={img} alt={`blog-${index}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog