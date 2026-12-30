'use client'
import { useRouter } from 'next/navigation';
import React from 'react'
import { useTranslation } from 'react-i18next';

function Rapid_operational_proceduresPage() {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <>
      <h1 className='text-[#364152] text-lg font-bold'>{t('Rapid operational procedures')}</h1>

      <section className='grid grid-cols-4 gap-4'>
        <button
          onClick={()=>router.push('/Pages/Home/Beauty_salons/Rapid_operational_procedures/New_booking')}
          className='border border-[#CDD5DF] h-14 text-[#4B5565] text-base font-bold rounded-3px cursor-pointer
          transition-all duration-300 ease-in-out
          hover:border-primary hover:text-primary hover:-translate-y-1 hover:shadow-md
          active:scale-[0.98]
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
          {t('New booking')}
        </button>

        <button 
          onClick={()=>router.push('/Pages/Home/Beauty_salons/Rapid_operational_procedures/Add_client')}
          className='border border-[#CDD5DF] h-14 text-[#4B5565] text-base font-bold rounded-3px cursor-pointer
          transition-all duration-300 ease-in-out
          hover:border-primary hover:text-primary hover:-translate-y-1 hover:shadow-md
          active:scale-[0.98]
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
          {t('Add entry without an appointment')}
        </button>

        <button
          onClick={()=>router.push('/Pages/Activity_Settings?tab=3')}
          className='border border-[#CDD5DF] h-14 text-[#4B5565] text-base font-bold rounded-3px cursor-pointer
          transition-all duration-300 ease-in-out
          hover:border-primary hover:text-primary hover:-translate-y-1 hover:shadow-md
          active:scale-[0.98]
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
          {t('Financial Affairs')}
        </button>

        <button 
          onClick={()=>router.push('/Pages/Activity_Settings?tab=4')}
          className='border border-[#CDD5DF] h-14 text-[#4B5565] text-base font-bold rounded-3px cursor-pointer
          transition-all duration-300 ease-in-out
          hover:border-primary hover:text-primary hover:-translate-y-1 hover:shadow-md
          active:scale-[0.98]
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
          {t('Team roster')}
        </button>
      </section>

    </>
  )
}

export default Rapid_operational_proceduresPage