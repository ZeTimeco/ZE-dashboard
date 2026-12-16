"use client"
import React from 'react'
import { useTranslation } from 'react-i18next'

function Filter({ getSericesSalon, filters, setFilters }) {
  const { i18n } = useTranslation()
  const isLtr = i18n.language?.startsWith('en')

  const handleTabClick = (tabId) => {
    setFilters((prev) => ({
      ...prev,
      category_id: tabId ?? null,
    }))
  }

  return (
    <>
      <section className='flex flex-wrap gap-4 mt-4'>
        {getSericesSalon?.tabs?.map((tab) => {
          const tabId = tab?.id ?? null
          const isActive = (filters?.category_id ?? null) === tabId
          const label = isLtr ? (tab?.name_en || tab?.name) : tab?.name

          return (
            <button
              key={tabId ?? 'all'}
              type="button"
              onClick={() => handleTabClick(tabId)}
              className={`border text-lg font-normal h-14 px-5 rounded-full cursor-pointer transition-colors duration-200 flex items-center gap-1.5 ${
                isActive
                  ? 'border-primary bg-[#FDF7E8] text-primary font-medium'
                  : 'border-[#CDD5DF] text-[#364152] hover:border-primary/60'
              }`}
            >
              <span>{label}</span>
              {tab?.count !== undefined && (
                <span className="text-sm">({tab.count})</span>
              )}
            </button>
          )
        })}
      </section>
    </>
  )
}

export default Filter