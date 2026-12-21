'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

function TotalIncome() {
  const {t} = useTranslation()
  const percentage = 18.4;
  const isPositive = percentage > 0;
  return (
    <>
      <article className='border border-[#D4AF3766] flex flex-col gap-2 p-4 rounded-3px bg-gradient-to-b from-[#FEF9E7CC] to-white  shadow-[0_2px_8px_0_rgba(0,0,0,0.03)]'>
        <h1 className='text-[#171202] text-sm font-medium'>{t('Total income for the day')}</h1>
        <h1 className='text-primary'>
          <span className='text-2xl font-bold'>450</span>
          <span className='text-sm font-semibold'>ر.س</span>
        </h1>

        <h4
          className={`flex gap-2 text-sm font-semibold ${
            isPositive ? "text-[#059669]" : "text-[#DC2626]"
          }`}
        >
          <img
            src={
              isPositive
                ? "/images/icons/arrow_Zigzag_Green.svg"
                : "/images/icons/arrow_Zigzag_Green.svg"
            }
            alt=""
          />

          <span>
            {isPositive ? "+" : ""}
            {percentage}%
          </span>

          <span>{t("Growth compared to yesterday")}</span>
        </h4>
        
      </article>
      
    </>
  )
}

export default TotalIncome