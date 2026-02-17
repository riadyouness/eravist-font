import { ReactNode } from 'react';
import FacebookPixel from './components/FacebookPixel';


export default async function RootLayout({ children }: { children: ReactNode }) {

  return (
    <>
    
      {children}
      <FacebookPixel />
    </>
  );

}