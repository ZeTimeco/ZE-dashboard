"use client"
import React from 'react'
import { useTranslation } from 'react-i18next'

function Filter({ filters, setFilters, counts = {} }) {
  const { t } = useTranslation()

  const tabs = [
    {
      key: 'all',
      label: t('everyone'),
      count: counts?.all,
      isActive: !filters?.status && !filters?.service_place,
      onClick: () => setFilters((prev) => ({ ...prev, status: '', service_place: '', page: 1 })),
    },
    {
      key: 'pending',
      label: t('Awaiting confirmation'),
      count: counts?.pending,
      isActive: filters?.status === 'pending',
      onClick: () => setFilters((prev) => ({ ...prev, status: 'pending', service_place: '', page: 1 })),
    },
    {
      key: 'in_progress',
      label: t('Under implementation'),
      count: counts?.in_progress,
      isActive: filters?.status === 'in_progress',
      onClick: () => setFilters((prev) => ({ ...prev, status: 'in_progress', service_place: '', page: 1 })),
    },
    {
      key: 'home',
      label: t('Home visits'),
      count: counts?.home,
      isActive: filters?.service_place === 'home',
      onClick: () => setFilters((prev) => ({ ...prev, status: '', service_place: 'home', page: 1 })),
    },
  ]

  return (
    <section className='rtl:w-[70%] ltr:w-[80%] grid grid-cols-4 gap-4 mt-4'>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={tab.onClick}
          className={`border text-lg font-normal h-14 px-4 rounded-full cursor-pointer transition-colors duration-200 flex items-center justify-center gap-1.5 ${
            tab.isActive
              ? 'border-primary bg-[#FDF7E8] text-primary font-medium'
              : 'border-[#CDD5DF] text-[#364152] hover:border-primary/60'
          }`}
        >
          <span>{tab.label}</span>
          {tab.count !== undefined && (
            <span className="text-sm">({tab.count})</span>
          )}
        </button>
      ))}
    </section>
  )
}

export default Filter
