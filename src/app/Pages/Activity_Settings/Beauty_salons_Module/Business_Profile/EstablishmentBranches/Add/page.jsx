"use client"
import { Dialog } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import Content from './Content'

function AddPage({open , setOpen}) {
  const {t} = useTranslation()
  return (
    <>
      <Dialog
        open={open}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        PaperProps={{ className: "rerquest-dialog" }}
      >
        {/* Close Button */}
        <section className="px-6 mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => { setOpen(false) }}
            className="border border-[#CDD5DF] hover:border-[#9AA4B2] w-12 h-12 rounded-[100px] flex justify-center items-center cursor-pointer transition-colors duration-200"
          >
            <img src="/images/icons/xx.svg" alt="" className="w-6 h-6 transition-transform duration-200" />
          </button>
        </section>

        {/* Header */}
        <header className='px-6'>
          <h1 className='text-[#364152] text-xl font-medium'>{t('Adding a new salon branch')}</h1>
          <h3 className='text-[#939393] text-base font-normal'>
            {t('Registering a new operational branch location and appointing a branch manager')}
          </h3>
        </header>

        <div className="border border-[#E3E8EF] my-4" />


        <div className='px-6'>
          <Content/>

          {/* btn */}
          <section className='flex gap-4 w-full my-4 '>
            <button className='w-full h-14 bg-primary text-white text-base font-medium rounded-3px hover:opacity-90 transition-opacity cursor-pointer'>
              {t('Confirm project creation')}
            </button>

            <button onClick={()=>setOpen(false)} className='w-full h-14  border border-[#697586] text-[#697586] text-base font-medium rounded-3px hover:opacity-90 transition-opacity cursor-pointer'>
              {t('cancel')}
            </button>
            
          </section>

        </div>
      </Dialog>
    </>
  )
}

export default AddPage