'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const BASE_FEE = 78745
const RATE_PER_KM = 3.5

function FeeProgressBar({ label, value, unit, min, max }) {
  const percent = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[#364152]">{label}</p>
        <p className="text-sm font-medium text-primary">
          {value} {unit}
        </p>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[#E8EDF3] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full rounded-full bg-primary"
        />
      </div>
    </div>
  )
}

function Instant_Fee_Simulator_Calculator() {
  const { t } = useTranslation()
  const distance = 13
  const orderValue = 350

  const distanceCost = distance * RATE_PER_KM
  const finalFees = Math.round(BASE_FEE + distanceCost)
  const netAmount = finalFees + orderValue

  const money = (amount) => `${amount} ${t('SAR')}`

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut', delay: 0.08 }}
      className="mt-4 flex flex-col gap-5 rounded-3px bg-[#FFF8EE] border border-[#F5DFA3] p-4 shadow-2xs"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-medium text-[#364152]">{t('Instant fee calculator')}</h2>
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="h-9 rounded-full border border-primary px-2 text-sm text-primary cursor-pointer hover:bg-primary/5 transition-colors duration-200"
        >
          {t('Calculation trial')}
        </motion.button>
      </div>

      <FeeProgressBar
        label={`${t('Estimated distance')}:`}
        value={distance}
        unit={t('km')}
        min={0}
        max={50}
      />

      <FeeProgressBar
        label={`${t('Customer service value')}:`}
        value={orderValue}
        unit={t('SAR')}
        min={0}
        max={1000}
      />

      <div className="rounded-3px bg-white border border-[#CDD5DF] p-3 ">
        <div className="flex items-center justify-between gap-3 ">
          <p className="text-sm text-[#364152]">{t('Basic fees')}:</p>
          <p className="text-sm font-medium text-[#364152]">{money(BASE_FEE)}</p>
        </div>

        <div className="flex items-center justify-between gap-3 border-b border-[#F2F4F7] py-3">
          <p className="text-sm text-[#364152]">
            {t('Distance cost')} ({distance} {t('km')} × {RATE_PER_KM} {t('SAR')}):
          </p>
          <p className="text-sm font-medium text-primary">{money(distanceCost)}+</p>
        </div>

        <div className="flex items-start justify-between gap-3 py-3">
          <p className="text-sm text-[#364152]">{t('Final delivery fees')}:</p>
          <p className="text-sm font-medium text-[#364152]">{money(finalFees)}</p>
        </div>

        <div className="flex items-center justify-between gap-3 ">
          <p className="text-sm text-[#364152]">{t('Net amount due from the customer')}:</p>
          <p className="text-sm font-medium text-[#364152]">{money(netAmount)}</p>
        </div>
      </div>
    </motion.section>
  )
}

export default Instant_Fee_Simulator_Calculator
