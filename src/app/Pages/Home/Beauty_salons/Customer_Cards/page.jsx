'use client'
import React from 'react'
import { useTranslation } from 'react-i18next';

function Customer_CardsPage() {
  const { t } = useTranslation();

  return (
    <>
      <h1 className='text-[#364152] text-lg font-bold'>{t('Pending customer confirmations')}</h1>
      
      <main className='grid grid-cols-2 gap-6'>

        <section className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] p-3 rounded-3px'>
          <div className='flex justify-between'>
            <div>
              <h1>لينا الحارثي</h1>
              <h3 className='text-[#939393]'>علاج الوجه الذهبي 24K (14:30)</h3>
            </div>
            
            <p className='flex gap-1 items-center border border-[#F79009] bg-[#FFFAEB] rounded-full px-2 w-fit h-10   text-[#DC6803] '>
              <span>
                <img src="/images/icons/clock-orange.svg" alt="" />
              </span>
              <span>
                35 دقيقة متبقية للقبول
              </span>
            </p>

          
          </div>
            {/* btn */}
            <div className='flex gap-6 w-full mt-6'>
              <button
                className='bg-primary text-white rounded-3px px-4 py-2 w-[70%] h-14 cursor-pointer
                transition-all duration-300 ease-in-out
                hover:scale-[1.02] hover:shadow-lg hover:brightness-110
                active:scale-[0.97]'
              >
                {t('Accept Booking')}
              </button>

              <button
                className='border border-[#7F7F7F66] text-[#7F7F7F66] rounded-3px px-4 py-2 w-[30%] h-14 cursor-pointer
                transition-all duration-300 ease-in-out
                hover:bg-gray-100 hover:border-gray-400 hover:text-gray-600
                hover:scale-[1.02]
                active:scale-[0.97]'
              >
                {t('cancel')}
              </button>
            </div>
          


          

        </section>

      </main>
    </>
  )
}

export default Customer_CardsPage