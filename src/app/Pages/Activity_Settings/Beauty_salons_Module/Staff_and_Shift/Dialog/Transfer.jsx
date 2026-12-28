'use client'
import { Dialog } from '@mui/material'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'

const branches = [
  {
    id: 'kingdom-tower',
    name: 'فرع برج المملكة الرئيسي',
    address: 'طريق الملك فهد، برج 4، الرياض',
  },
  {
    id: 'gallery-mall',
    name: 'فرع غاليري مول الفاخر',
    address: 'شارع العليا ، غاليري مول بوابة 2، الرياض',
  },
]

function Transfer({ open, setOpen }) {
  const { t } = useTranslation()
  const [selectedBranch, setSelectedBranch] = useState(branches[0].id)

  return (
    <MotionConfig reducedMotion="user">
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      PaperProps={{
        className: 'rerquest-dialog',
        sx: { borderRadius: '16px' },
      }}
    >
      <section className="px-6 mt-6 flex justify-end">
        <motion.button
          type="button"
          whileHover={{ scale: 1.06, backgroundColor: '#F8FAFC' }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          onClick={() => setOpen(false)}
          className="border border-[#CDD5DF] hover:border-[#9AA4B2] w-12 h-12 rounded-[100px] flex justify-center items-center cursor-pointer transition-colors duration-200"
        >
          <img src="/images/icons/xx.svg" alt="" className="w-6 h-6" />
        </motion.button>
      </section>

      <header className="px-6">
        <h1 className="text-[#364152] text-lg font-medium">
          {t('Employee Transfer')} سارة السيد
        </h1>
      </header>

      <div className="border-t border-[#E3E8EF] my-4" />

      <main className="px-6 pb-6 flex flex-col gap-4">
        <p className="text-[#364152] text-base font-medium">
          {t('Choose the active work branch')}
        </p>

        <div className="flex flex-col gap-3">
          {branches.map((branch) => {
            const selected = selectedBranch === branch.id
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedBranch(branch.id)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-lg border text-start cursor-pointer transition-colors duration-200 ${
                  selected
                    ? 'border-primary bg-[#FBF6E9]'
                    : 'border-[#E3E8EF] bg-white hover:border-[#CDD5DF]'
                }`}
              >
                <span className="flex flex-col gap-1">
                  <span className="text-[#364152] text-base font-medium">
                    {branch.name}
                  </span>
                  <span className="text-[#9AA4B2] text-sm font-normal">
                    {branch.address}
                  </span>
                </span>

                {selected && (
                  <img src="/images/icons/true_yellow.svg" alt="" />
                )}
              </button>
            )
          })}
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
          whileTap={{ scale: 0.985 }}
          onClick={() => setOpen(false)}
          className="w-full h-14 bg-primary text-white text-base font-medium rounded-lg shadow-xs hover:shadow-md transition-all cursor-pointer"
        >
          {t('Cancel')}
        </motion.button>
      </main>
    </Dialog>
    </MotionConfig>
  )
}

export default Transfer
