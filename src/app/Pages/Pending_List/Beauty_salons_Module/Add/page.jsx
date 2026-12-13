'use client'
import { Dialog } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import Content from './Content';

function AddPage({open , setOpen}) {
  const {t} = useTranslation();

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
        <header
          className='px-6'
        >
          <h1 className='text-[#364152] text-xl font-medium'>{t('Adding a new service')}</h1>
          <h3 className='text-[#939393] text-base font-normal'>
            {t('Choose a service approved from the unified Zetem services directory.')}
          </h3>
        </header>

        <div className="border border-[#E3E8EF] my-4" />

        <div className='px-6'>
          <Content/>


          {/* note */}
          <section className='border border-[#D3D3D3] bg-[#EEF2F6] p-4'>
            <h1 className='text-primary text-base font-normal'>{t('Role preview')}</h1>
            <div className='flex justify-between'>
              <p className='text-[#4E4E4E] text-sm font-normal'>
                <span>{t('Attributive arrangement')} : </span>
                <span>#3</span>
              </p>

              <p className='text-[#4E4E4E] text-sm font-normal'>
                <span>{t('Expected wait')} : </span>
                <span>85 دقيقة</span>
              </p>
            </div>
          </section>

          {/* btn */}
          <button className='bg-primary text-white w-full h-14 rounded-3px my-4 cursor-pointer'>
            {t('Enter the waiting list')}
          </button>
          
        </div>

        
      </Dialog>
      
    </>
  )
}

export default AddPage