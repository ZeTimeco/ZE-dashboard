'use client'
import React from 'react'
import Time_and_Day1 from './Time_and_Day1'
import { motion } from 'framer-motion'

function SalonBranchPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <div className='border border-primary text-sm bg-[#FDF7E8] text-primary w-full min-h-14 py-2 rounded-3px flex items-center px-4 my-4 '>
        التوقيت المعتاد (10:00 - 22:00 , الجمعة 13:30)
      </div>
      <Time_and_Day1 />
    </motion.div>
  )
}

export default SalonBranchPage