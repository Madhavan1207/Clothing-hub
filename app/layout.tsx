import './globals.css';import {Suspense} from 'react';import {Shell} from '@/components'
export const metadata={title:'Mamba Boutique',description:'Men’s & kids’ fashion — demo storefront',icons:{icon:'/icon.svg'}}
export default function L({children}:{children:React.ReactNode}){return <html lang="en-IN"><body><Suspense><Shell>{children}</Shell></Suspense></body></html>}
