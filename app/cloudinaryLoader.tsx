import { ImageLoader } from 'next/image';

const myLoader: ImageLoader = ({ src, width, quality }) => {
  // 1. تنظيف الـ src: استخراج اسم الملف فقط وحذف أي فواصل (,) زائدة في النهاية
  // هذا سيحول "image.webp," إلى "image.webp"
  const CLOUDINARY_ID = process.env.NEXT_PUBLIC_CLOUDINARY
  const fileName = src.split('/').pop()?.replace(/,$/, '').trim();

  // 2. إعدادات التحجيم والجودة (تأكد من الربط بفاصلة بين المعاملات فقط)
  const params = [
    //`w_${width || 'auto'}`,
    `f_auto`,
    `q_${quality || 'auto'}`
  ].join(',');

  // 3. بناء الرابط: 
  // - تأكد من عدم وجود فاصلة زائدة بين الـ params واسم الملف
  // - إذا كانت صورك داخل مجلد 'products' أضفها هنا
  return `https://res.cloudinary.com/${CLOUDINARY_ID}/image/upload/${params}/${fileName}`;
}

export default myLoader;