'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

function Boxes() {
  const {t} = useTranslation()
  return (
    <main className='grid grid-cols-2 gap-3'>

      <article className='group relative overflow-hidden bg-white border border-slate-200/85 rounded-3px p-5 shadow-xs hover:shadow-lg hover:border-red-200 transition-all duration-300'  >
        <div className='flex items-center gap-3.5'>
          <div className='w-12 h-12 flex justify-center items-center bg-[#FEF3F2]/30 rounded-3px group-hover:scale-110 group-hover:bg-[#FEF3F2]/50 transition-all duration-300 shadow-xs'>
            <img src="/images/icons/invoice-red.svg" alt="" className='w-6 h-6 transition-transform duration-300 group-hover:rotate-3' />
          </div>
          <p className='text-slate-600 font-medium text-sm lg1:text-base group-hover:text-slate-900 transition-colors'>
            {t('Completed Bookings')}
          </p>
        </div>
        <div className='mt-4 flex items-baseline justify-between'>
          <p className='text-slate-900 text-xl lg1:text-2xl font-medium tracking-tight'>
            2
          </p>
        </div>
        <div className='absolute -bottom-6 -left-6 w-20 h-20 bg-red-500/5 rounded-3px blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500'></div>
      </article>

      <article className='group relative overflow-hidden bg-white border border-slate-200/85 rounded-3px p-5 shadow-xs hover:shadow-lg hover:border-emerald-200 transition-all duration-300'  >
        <div className='flex items-center gap-3.5'>
          <div className='w-12 h-12 flex justify-center items-center bg-[#B4F0CC]/30 rounded-3px group-hover:scale-110 group-hover:bg-[#B4F0CC]/50 transition-all duration-300 shadow-xs'>
            <img src="/images/icons/invoice-green.svg" alt="" className='w-6 h-6 transition-transform duration-300 group-hover:rotate-3' />
          </div>
          <p className='text-slate-600 font-medium text-sm lg1:text-base group-hover:text-slate-900 transition-colors'>
            {t('Currently in service')}
          </p>
        </div>
        <div className='mt-4 flex items-baseline justify-between'>
          <p className='text-slate-900 text-xl lg1:text-2xl font-medium tracking-tight'>
            2
          </p>
        </div>
        <div className='absolute -bottom-6 -left-6 w-20 h-20 bg-emerald-500/5 rounded-3px blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500'></div>
      </article>


    </main>
  )
}

export default Boxes