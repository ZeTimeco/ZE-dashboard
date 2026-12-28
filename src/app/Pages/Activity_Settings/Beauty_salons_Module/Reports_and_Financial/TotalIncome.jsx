'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

function TotalIncome() {
  const {t} = useTranslation()
  const percentage = 18.4;
  const isPositive = percentage > 0;
  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        whileHover={{ y: -2, boxShadow: '0 8px 20px rgba(0, 0, 0, 0.05)' }}
        className='border border-[#D4AF3766] hover:border-[#D4AF37] flex flex-col gap-2 p-4 rounded-3px bg-gradient-to-b from-[#FEF9E7CC] to-white shadow-[0_2px_8px_0_rgba(0,0,0,0.03)] transition-colors duration-200'
      >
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
        
      </motion.article>
      
    </>
  )
}

export default TotalIncome