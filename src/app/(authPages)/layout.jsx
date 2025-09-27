import React from 'react'

export default function layout({children}) {
  return (
    <div>

        <div>
            <p className='text-2xl text-center mt-10'>NextJS Website</p>
            {children}
        </div>
    </div>
  )
}
