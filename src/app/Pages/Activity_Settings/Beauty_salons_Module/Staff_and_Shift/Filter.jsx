'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

  function Filter() {
    const {t} = useTranslation()
    const filters = [
      {id:1 , name:'The entire team'},
      {id:2 , name:'morning'},
      {id:3 , name:'My evening'},
      {id:4 , name:'Split shift'},
      {id:5 , name:'Full-time'}
    ]

    return (
      <>
        <main className='flex gap-3 my-4'>
        
          {filters?.map((fil)=>(
            <div  
              key={fil.id} 
              className='border border-[#CDD5DF] w-fit p-2 rounded-full'
            >
                {t(fil.name)}
          </div>
          ))}
        </main>
        
      </>
    )
}

export default Filter