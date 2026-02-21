import { ImageLoader } from 'next/image';

const myLoader: ImageLoader = ({ src, width, quality }) => {
  const CLOUDINARY_ID = process.env.NEXT_PUBLIC_CLOUDINARY
  const fileName = src.split('/').pop()?.replace(/,$/, '').trim();
  
  const params = [
    `f_auto`,
    `w_${width || 'auto'}`, 
    `q_${quality || 'auto'}`, 
  ].join(',');

  //return `https://res.cloudinary.com/${CLOUDINARY_ID}/image/upload/${params}/${fileName}`;
  return `https://res.cloudinary.com/${CLOUDINARY_ID}/image/upload/${fileName}`;
}

export default myLoader;