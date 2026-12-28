'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

function Calculation_criteria() {
  const { t } = useTranslation()

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="flex flex-col gap-5 rounded-3px bg-white p-4 shadow-[0_0_4px_0_rgba(0,0,0,0.20)] hover:shadow-[0_4px_14px_0_rgba(0,0,0,0.08)] transition-shadow duration-200"
    >
      <h1 className="text-base font-medium text-[#364152]">
        {t('Criteria for calculating home service fees')}
      </h1>

      {/*Basic crew transfer fee  */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-[#5C5C5C]">{t('Basic crew transfer fee')}</p>
          <p className="text-sm font-medium text-primary">
            50 ر.س
          </p>
        </div>
        <label className="flex h-11 items-center rounded-3px border border-[#E3E8EF] focus-within:border-primary px-3 transition-colors duration-200">
          <input
            type="text"
            className="w-full bg-transparent text-sm text-[#364152] outline-none"
          />
        </label>
        <p className=" text-xs  text-[#949494]">
          {t('Calculated automatically as a service-opening fee for crew travel and preparing the work kit.')}
        </p>
      </div>

      {/* Price per kilometer */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-[#5C5C5C]">{t('Price per kilometer')}</p>
          <p className="text-sm font-medium text-primary">
            50 ر.س
          </p>
        </div>
        <label className="flex h-11 items-center rounded-3px border border-[#E3E8EF] focus-within:border-primary px-3 transition-colors duration-200">
          <input
            type="text"
            className="w-full bg-transparent text-sm text-[#364152] outline-none"
          />
        </label>
        <p className="text-xs  text-[#949494]">
          {t("Calculated automatically based on the driving distance from the branch to the customer's door.")}
        </p>
      </div>
    </motion.section>
  )
}

export default Calculation_criteria
