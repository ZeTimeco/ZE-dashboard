'use client'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useTranslation } from 'react-i18next'

  function Filter() {
    const {t} = useTranslation()
    const router = useRouter()
    const filters = [
      {id:1 , name:'The entire team'},
      {id:2 , name:'morning'},
      {id:3 , name:'My evening'},
      {id:4 , name:'Split shift'},
      {id:5 , name:'Full-time'}
    ]

    return (
      <>
        <main className='grid grid-cols-2'>
          <div className='flex gap-3 my-4'>
            {filters?.map((fil)=>(
              <div  
                key={fil.id} 
                className='border border-[#CDD5DF] w-fit p-2 rounded-full'
              >
                  {t(fil.name)}
            </div>
            ))}
          </div>
          <div className='flex justify-end'>
            <button 
              onClick={()=>router.push(`/Pages/Activity_Settings/Beauty_salons_Module/Staff_and_Shift/Add`)}
              className='bg-primary text-white w-[50%] h-12 rounded-3px cursor-pointer'>{t('Adding a new team member')}</button>
          </div>
        </main>
        
      </>
    )
}

export default Filter