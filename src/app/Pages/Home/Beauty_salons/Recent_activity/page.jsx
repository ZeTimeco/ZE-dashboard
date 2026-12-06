'use client'
import React from 'react'
import { useTranslation } from 'react-i18next';

function Recent_activityPage() {
  const { t } = useTranslation();
  return (
    <>
      <header className='flex justify-between'>
        <h1 className='text-[#364152] text-lg font-bold'>{t('Summary of recent activity')}</h1>
        <button className='text-primary text-lg font-medium cursor-pointer'>{t('View all')}</button>
      </header>

      <section className=' flex flex-col gap-4 mb-5'>
        
        <div className='bg-[#FDF7E8] flex items-center justify-between p-4 rounded-3px '>
          <div className='flex flex-col gap-1'>
            <h1 className='text-[#364152] text-base font-bold'>حجز عميل جديد</h1>
            <p className='text-[#4B5565] text-sm font-medium'>طلبت لينا الحارثي جلسة علاج الوجه بالذهب عيار 24 قيراطًا في تمام الساعة 14:30. الموعد النهائي للتأكيد ساري المفعول.</p>
          </div>
          <button className='cursor-pointer'>
            <img src="/images/icons/arrow_grey_left.svg" alt="" />
          </button>
        </div>

      </section>
    </>
  )
}

export default Recent_activityPage