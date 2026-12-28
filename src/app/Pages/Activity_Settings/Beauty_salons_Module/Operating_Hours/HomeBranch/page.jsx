'use client'
import React from 'react'
import Time_and_Day2 from './Time_and_Day2'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

function HomeBranchPage() {
  const {t} = useTranslation()
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <div className='flex flex-col md:flex-row gap-2'>
        <p className='border border-primary text-sm bg-[#FDF7E8] text-primary w-full min-h-14 py-2 rounded-3px flex items-center px-4 my-2 md:my-4 '>
          {t('Home service requests are available to customers only on active days and within the delivery time slots specified below.')}
        </p>

        <p className='border border-[#5978DD] text-sm bg-[#ECF1FF] text-[#5978DD] w-full min-h-14 py-2 rounded-3px flex items-center px-4 my-2 md:my-4 '>
          {t('Aligning in-home service days with salon operating hours')}
        </p>
      </div>
      <Time_and_Day2 />
    </motion.div>
  )
}

export default HomeBranchPage