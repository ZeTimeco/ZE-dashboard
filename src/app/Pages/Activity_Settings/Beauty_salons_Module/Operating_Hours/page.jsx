'use client'
import { AnimatePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SalonBranchPage from './SalonBranch/page'
import HomeBranchPage from './HomeBranch/page'

function Operating_HoursPage() {
  const {t} = useTranslation()
  const [activeTab, setActiveTab] = useState('salon')
  const [open2, setOpen2] = useState(false);
  const dropdownRef2 = useRef(null);
  const [selectedCategory2, setSelectedCategory2] = useState(null);
  const categories2 = ['sara' , 'saly'];
  useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef2.current && !dropdownRef2.current.contains(event.target)) { setOpen2(false); }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
  }, []);
  const inputClassName = "w-4 h-4 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";
  const inputClassName2 = "w-5 h-5 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";

  return (
    <>
      {/* <header className='flex flex-col gap-4'>
        <div className='flex flex-col gap-px'>
          <h1 className='text-[#364152] text-base font-medium'>{t('Operating Hours and Duty Rosters')}</h1>
          <h4 className='text-sm font-normal'>
            <span className='text-[#4B5565]'>{t('Preparing a work schedule')}</span>
            <span className='text-primary'> لـ فرع برج المملكة الرئيسي</span>
          </h4>
        </div>
      </header> */}

      <header>
        <div ref={dropdownRef2} className="relative w-full">
          {/* Label */}
          <label
            htmlFor="service-name"
            className="block text-[#364152] text-sm font-medium mb-2"
          >
            {t('Preparing a work schedule')}
          </label>
  
          {/* Main Input */}
          <div className="relative flex items-center">
            <input
              id="service-name"
              type="text"
              placeholder={t("Preparing a work schedule")}
              value={selectedCategory2?.name || ""}
              readOnly
              onClick={() => setOpen2((prev) => !prev)}
              className="w-full h-11 px-3 pe-10 border border-[#C8C8C8] focus:border-primary bg-white text-sm text-[#364152] placeholder:text-[#9AA4B2] rounded-3px outline-none transition-colors duration-200 cursor-pointer"
            />
  
            <p
              onClick={() => setOpen2((prev) => !prev)}
              className="flex gap-2 absolute end-3 cursor-pointer transition-transform duration-200"
            >
              <span className='text-[#364152] text-sm font-normal'>{t('Change branch')}</span>
              <span>
                {open2 ? (
                  <img src="/images/icons/ArrowUp.svg" alt="up" />
                ) : (
                  <img src="/images/icons/ArrowDown.svg" alt="down" />
                )}
              </span>
            </p>
          </div>
  
          {/* Dropdown */}
          <AnimatePresence>
            {open2 && (
              <main className="absolute z-20 w-full bg-white border border-[#CDD5DF] border-t-0 max-h-40 overflow-y-auto">
                <section className="px-2 py-2">
              
                  {/* Categories */}
                  {categories2.map((cat) => (
                    <div key={cat}>
                      <div
                        onClick={() => {
                          setSelectedCategory2({ name: cat });
                          setOpen2(false);
                        }}
                        className="flex justify-between mt-3 cursor-pointer items-center"
                      >
                        <p className="text-[#364152] text-sm font-medium">
                          {cat}
                        </p>
  
                        <input
                          type="checkbox"
                          checked={selectedCategory2?.name === cat}
                          readOnly
                          className={inputClassName2}
                        />
                      </div>
  
                    </div>
                  ))}
  
                </section>
              </main>
            )}
          </AnimatePresence>
        </div>

      </header>
      
      <section className='bg-[#EEF2F6] grid grid-cols-2 p-1 rounded-3px mt-4'>
        <button
          type="button"
          onClick={() => setActiveTab('salon')}
          className={`h-11 rounded-3px text-base cursor-pointer transition-colors duration-200 ${
            activeTab === 'salon'
              ? 'bg-primary text-white font-medium shadow-xs'
              : 'text-[#4B5565] font-normal'
          }`}
        >
          {t('Salon Opening Hours')} (5/7)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className={`h-11 rounded-3px text-base cursor-pointer transition-colors duration-200 ${
            activeTab === 'home'
              ? 'bg-primary text-white font-medium shadow-xs'
              : 'text-[#4B5565] font-normal'
          }`}
        >
          {t('Home service')} (7/7)
        </button>
      </section>

      <section className='mt-4'>
        {activeTab === 'salon' ? (
          <SalonBranchPage />
        ) : (
          <HomeBranchPage />
        )}
      </section>


      <button className='bg-primary text-white w-[30%] h-14 rounded-3px my-4 cursor-pointer'>
        {t('Tracking work hours and shift schedules')}
      </button>
    </>
  )
}

export default Operating_HoursPage