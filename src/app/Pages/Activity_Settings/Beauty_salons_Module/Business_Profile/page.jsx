'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import EstablishmentBranchesPage from './EstablishmentBranches/page'
import CommercialProfilePage from './CommercialProfile/page'

function Business_ProfilePage() {
  const {t} = useTranslation()
  const [activeTab, setActiveTab] = useState('branches')

  return (
    <>
    <header className='flex flex-col gap-1'>
      <h1 className='text-[#364152] text-base font-medium'>{t('Facility and Business Branch Management')}</h1>
      <h3 className='text-[#4B5565] text-sm font-normal'>{t('Setting up and modifying the commercial profile, branches, and the appointment of managers')}</h3>
    </header>

    <section className='bg-[#EEF2F6] grid grid-cols-2 p-1 rounded-3px mt-4'>
      <button
        type="button"
        onClick={() => setActiveTab('branches')}
        className={`h-11 rounded-3px text-base cursor-pointer transition-colors duration-200 ${
          activeTab === 'branches'
            ? 'bg-primary text-white font-medium shadow-xs'
            : 'text-[#4B5565] font-normal'
        }`}
      >
        {t('Establishment branches')}
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('commercial')}
        className={`h-11 rounded-3px text-base cursor-pointer transition-colors duration-200 ${
          activeTab === 'commercial'
            ? 'bg-primary text-white font-medium shadow-xs'
            : 'text-[#4B5565] font-normal'
        }`}
      >
        {t('Commercial Profile')}
      </button>
    </section>

    <section className='mt-4'>
      {activeTab === 'branches' ? (
        <EstablishmentBranchesPage />
      ) : (
        <CommercialProfilePage />
      )}
    </section>
      
    </>
  )
}

export default Business_ProfilePage