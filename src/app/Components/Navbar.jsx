"use client";
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function Navbar() {

    const pathNAme = usePathname();
    console.log(pathNAme);


    if (pathNAme == '/Login' || pathNAme == '/Register') {
        return <></>;
    }
    else {

        return (
            <div className='max-h-screen flex justify-between mx-20 mt-6'>
                <div>
                    <h2>NextJS</h2>
                </div>

                <ul className='flex gap-20'>
                    <Link href="/"><li>Home</li></Link>
                    <Link href="/services"><li>All Services</li></Link>
                    <Link href="/about" ><li>About</li></Link>
                </ul>

                <div className='flex gap-3'>
                    <Link href={"/Login"}><button className='btn btn-error'>Login</button></Link>
                    <Link href={"/Register"}><button className='btn btn-error'>Register</button></Link>
                </div>


            </div>
        )
    }
}
