import { ImageLoader } from 'next/image';

const myLoader: ImageLoader = ({ src, width, quality }) => {
  // 1. استخراج اسم الملف فقط (مثلاً bag.jpg)
  const segments = src.split('/');
  const fileName = segments[segments.length - 1];

  // 2. إعدادات التحجيم والجودة
  const params = [
    `w_${width}`,
    `q_${quality || 'auto'}`,
    'f_auto',
    'c_limit'
  ];

  // 3. رقم الإصدار الذي حصلت عليه من الرابط الناجح
  const version = 'v1768363728';

  // الرابط النهائي مع رقم الإصدار لضمان عدم حدوث 404
  //return `https://res.cloudinary.com/dwucvko0n/image/upload/${params.join(',')}/${version}/${fileName}`;
  return `https://res.cloudinary.com/dwucvko0n/image/upload/${params.join(',')}/${fileName}`;
}

export default myLoader;