import Link from 'next/link'
import React from 'react'

export default function User({ user }) {

    return (
        <div className='border-2 border-amber-50 rounded-2xl p-8 mx-10'>
            User Name: {user.name} <br />
            Email: {user.email} <br />
            Address: {user.address.street} <br />
            
            <Link href={`/services/${user.id}`}> <button className='btn btn-primary'>More Info</button> </Link>
            
       </div>
    )
}
