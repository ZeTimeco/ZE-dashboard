"use client"
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import DetailsPage from './Details/page';
import { fabClasses } from '@mui/material';

function Cards() {
  const {t} = useTranslation();

  const [open , setOpen] = useState(false)
  
  const btnStatus = (status) =>{
    switch (status){
      case 'x' : 
        return (
          <div className='w-full grid grid-cols-2 gap-4'>
            <button className='bg-primary text-white text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('approval')}</button>
            <button className='bg-[#F25C05] text-white text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('reject')}</button>
          </div>
        )
      case 'y' : 
        return (
          <div className='w-full grid grid-cols-2 gap-4'>
            <button className='bg-primary text-white text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('Service completion')}</button>
            <button className='border border-[#7F7F7F66] text-[#7F7F7F66] text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('the details')}</button>
          </div>
        )
      case 'z' : 
        return (
          <div className='w-full grid grid-cols-2 gap-4'>
            <button className='bg-primary text-white text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('Attendance check-in')}</button>
            <button className='border border-[#7F7F7F66] text-[#7F7F7F66] text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('the details')}</button>
          </div>
        )
      case 'a' : 
        return (
          <div className='w-full'>
            <button onClick={()=>setOpen('true')} className='border border-[#7F7F7F66] text-[#7F7F7F66] text-sm font-medium w-full h-10 rounded-3px cursor-pointer'>{t('the details')}</button>
          </div>
        )
      case 'p' : 
        return (
          <div className='w-full flex gap-2'>
            <button className='border border-primary w-[10%] rounded-3px flex justify-center items-center cursor-pointer'><img src="/images/icons/whatsappGreen.svg" alt="" /></button>
            <button className='border border-primary w-[10%] rounded-3px flex justify-center items-center cursor-pointer'><img src="/images/icons/call_yellow.svg" alt="" /></button>
            <button className='bg-primary text-white text-sm font-medium h-10 w-[60%] rounded-3px cursor-pointer'>{t('Start Service')}</button>

            <button className='border border-[#DDDDDD66] bg-[#FDFDFD] w-[10%] rounded-3px flex justify-center items-center cursor-pointer'><img src="/images/icons/arrow-up.svg" alt="" /></button>
            <button className='border border-[#DDDDDD66] bg-[#FDFDFD] w-[10%] rounded-3px flex justify-center items-center cursor-pointer'><img src="/images/icons/ArrowDown_gray.svg" alt="" /></button>


          </div>
        )
    }
  }

  return (
    <>
      <main className='grid grid-cols-2 gap-6'>
        <section className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] p-4 flex flex-col gap-2'>
          <div className='flex justify-between'>
            <h1 className='text-[#364152] text-lg font-medium'>لينا الحارثي</h1>
            <p className='w-fix px-4 rounded-full flex items-center border border-[#F79009] bg-[#FFFAEB] text-[#DC6803] text-xs font-normal'>بانتظار التأكيد</p>
          </div>

          <p className='text-[#939393] text-base font-normal'>جلسة نضارة الوجه بذهب عيار 24 • د. منى زكي</p>

          <div className='flex justify-between'>
            <p className='flex gap-1 text-[#364152] text-base font-normal'>
              <span><img src="/images/icons/clock-orange.svg" alt="" /></span>
              <span>11:00 </span>
              <span> (45 دقيقة) </span>
            </p>
            
            <p className='text-primary text-lg font-bold'>280 ر.س</p>
          </div>

          {/* btn */}
          {btnStatus('a')}

          
        </section>

      </main>


      <DetailsPage  open={open} setOpen={setOpen}/>
      
    </>
  )
}

export default Cards