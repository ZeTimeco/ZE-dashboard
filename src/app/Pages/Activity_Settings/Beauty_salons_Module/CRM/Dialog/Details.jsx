'use client'
import { Dialog } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'

function Details({open , setOpen}) {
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
          <h1 className='text-[#364152] text-lg font-medium'>{t('Aesthetic Profile')} - لينا الحارثي</h1>      
        </header>

        <div className="border border-[#E3E8EF] my-4 " />
        <main className='px-6 flex flex-col gap-4 mb-6'>
          <section className='flex gap-2'>
            <div className='w-12.5 h-12.5 rounded-full'>
              <img src="/images/woman.svg" alt="" />
            </div>

            <div className='flex flex-col gap-px'>
              <h1 className='text-[#364152] text-base font-medium'>لينا الحارثي</h1>
              <h4 className='text-[#919191] text-sm font-normal'>lina.harthi@example.com</h4>
              <h4 className='text-primary text-sm font-normal'>عميلة VIP • 8 حجوزات مكتملة</h4>

            </div>
          </section>

          <section className='bg-[#EEF2F6] border border-[#D3D3D3] rounded-3px px-4 py-2'>
            <h4 className='text-primary text-base font-medium'>{t('Preferences and preferred options')}</h4>
            <ul className="list-disc list-inside text-[#4E4E4E] text-sm font-normal flex flex-col gap-2 mt-2 ">
              <li>تفضل رذاذ الذهب المرطب</li>
            </ul>
          </section>

          <section className='bg-[#EEF2F6] border border-[#D3D3D3] rounded-3px px-4 py-2 flex flex-col gap-1 '>
            <h4 className='text-[#4E4E4E] text-base font-medium'>{t('Aesthetic and operational observations')} : </h4>
            <h4 className='text-[#4E4E4E] text-sm font-normal'>عميلة VIP دائمة. تفضل أجواء هادئة بدون ضوضاء أثناء جلسة البشرة.</h4>
          </section>
          
        </main>
        


      </Dialog>

    </>
  )
}

export default Details