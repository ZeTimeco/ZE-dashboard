'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import AddPage from './Add/page'

function Title() {
  const {t} = useTranslation()
  const [openAdd , setOpenAdd] = useState(false)
  return (
    <>
      <header className='flex justify-between'>
        
        <div>
          <h1 className='text-[#364152] text-base font-medium'>{t('Active branches')}</h1>
          <h4 className='text-[#4B5565] text-sm font-medium'>
            <span>4</span> {' '}
            <span>{t('of origin')}</span> {' '}
            <span>5</span>  {' '}
            <span>{t('Branches included in the plan')}</span> 
          </h4>
        </div>

        <button 
          className='h-14 bg-primary text-white px-4 text-base font-normal rounded-3px cursor-pointer'
          onClick={()=>setOpenAdd(true)}
        >
          {t('Adding a new branch')}
        </button>


      </header>


      <AddPage open={openAdd} setOpen={setOpenAdd}/>
      
    </>
  )
}

export default Title