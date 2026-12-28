'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const DEFAULT_SERVICES = [
  { id: 1, name: 'جلسة نضارة الوجه بذهب عيار 24', percentage: 85 },
  { id: 2, name: 'قص وسشوار ملكي فاخر', percentage: 5 },
  { id: 3, name: 'مناكير وباديكير سبا', percentage: 45 },
]

function Percentage({ services = DEFAULT_SERVICES }) {
  const { t } = useTranslation()

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut', delay: 0.08 }}
      className='border border-[#CDD5DF] rounded-3px bg-white p-4 flex flex-col gap-4 shadow-2xs'
    >
      <h1 className='text-[#364152] text-base font-medium'>
        {t('Most requested and popular services')}
      </h1>

      <div className='flex flex-col gap-4'>
        {services.map((item, idx) => {
          const pct = Math.min(100, Math.max(0, Number(item.percentage) || 0))
          return (
            <div key={item.id ?? item.name} className='flex flex-col gap-1.5'>
              <div className='flex items-center justify-between gap-2 text-sm'>
                <h3 className='text-[#364152] font-normal'>{item.name}</h3>
                <span className='text-primary font-medium'>{pct}%</span>
              </div>

              <div className='w-full h-2.5 bg-[#EEF2F6] rounded-full overflow-hidden'>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 + idx * 0.08 }}
                  className='h-full bg-primary rounded-full'
                />
              </div>
            </div>
          )
        })}
      </div>
    </motion.main>
  )
}

export default Percentage
