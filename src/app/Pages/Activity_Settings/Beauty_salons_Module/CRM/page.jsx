'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'
import Cards from './Cards'

function CRMpage() {
  const {t} = useTranslation()
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <header>
          <h1 className='text-[#364152] text-lg font-medium'>{t('Customer Relationship Management and Aesthetic Records')}</h1>
          <h4 className='text-[#4B5565] text-base font-normal'>تفضيلات العميلات، سجل الحساسية الطبية، ومجموع الإنفاق</h4>
        </header>

        {/* search */}
        <section className='my-8 relative group'>
          <div className='absolute right-3 top-1/2 -translate-y-1/2 transition-transform duration-200 group-focus-within:scale-110'>
            <img src="/images/icons/search.svg" alt="" className='w-4 h-4'/>
          </div>
          
          <input 
            type="text"  
            className='border border-[#C8C8C8] focus:border-primary rounded-3px h-11 w-full md:w-[50%] pr-8 pl-3 outline-0 transition-colors duration-200 bg-white' 
            placeholder={t('Search by transaction name or mobile number ...')}
          />
        </section>

        {/*  */}
        <Cards />
      </motion.div>
    </MotionConfig>
  )
}

export default CRMpage