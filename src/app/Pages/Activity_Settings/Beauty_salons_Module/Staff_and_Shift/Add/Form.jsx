'use client'
import { AnimatePresence } from 'framer-motion'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const SERVICE_KEYS = ['Thai massage', 'Beard shave', 'Moroccan bath']
const VISIBLE_CHIPS = 2

function Form() {
  const {t} = useTranslation()
  
  const [open1, setOpen1] = useState(false);
  const dropdownRef1 = useRef(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const toggleService = (key) => {
    setSelectedServices((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    )
  }
  const visibleChips = selectedServices.slice(0, VISIBLE_CHIPS)
  const hiddenCount = Math.max(selectedServices.length - VISIBLE_CHIPS, 0)


  const [open2, setOpen2] = useState(false);
  const dropdownRef2 = useRef(null);
  const [selectedCategory2, setSelectedCategory2] = useState(null);
  const categories2 = ['sara' , 'saly'];

  const [open3, setOpen3] = useState(false);
  const dropdownRef3 = useRef(null);
  const [selectedCategory3, setSelectedCategory3] = useState(null);
  const categories3 = ['العربية', 'English'];
  
  useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef1.current && !dropdownRef1.current.contains(event.target)) { setOpen1(false); }
        if (dropdownRef2.current && !dropdownRef2.current.contains(event.target)) { setOpen2(false); }
        if (dropdownRef3.current && !dropdownRef3.current.contains(event.target)) { setOpen3(false); }

      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
  }, []);

  const inputClassName = "w-4 h-4 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";
  const inputClassName2 = "w-5 h-5 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";


  return (
    <main className='grid grid-cols-2 gap-4'>
      {/* Service multi-select */}
      <section ref={dropdownRef1} className="relative w-full">
        <label className="block text-sm mb-2">
          <span className="text-[#364152] font-medium">{t('Choose service')}</span>{' '}
          <span className="text-[#8E8E8E] font-normal">({selectedServices.length} {t('services')})</span>
        </label>

        <div
          role="button"
          tabIndex={0}
          onClick={() => setOpen1((prev) => !prev)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setOpen1((prev) => !prev)
            }
          }}
          className="relative flex w-full min-h-11 items-center gap-2 border border-[#C8C8C8] focus:border-primary bg-white px-3 py-1.5 pe-10 cursor-pointer rounded-3px outline-none transition-colors duration-200"
        >
          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            {selectedServices.length === 0 && (
              <span className="text-sm text-[#9AA4B2]">{t('Choose service')}</span>
            )}
            {visibleChips.map((key) => (
              <span
                key={key}
                className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[#E2E2E2] bg-[#EDE7FD] px-2.5 text-xs text-[#505050]"
              >
                {t(key)}
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    toggleService(key)
                  }}
                  className="text-[#9AA4B2] text-sm leading-none cursor-pointer"
                >
                  ×
                </button>
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="inline-flex h-7 items-center rounded-full bg-[#F3E8FF] px-2.5 text-xs font-medium text-[#7C3AED]">
                {hiddenCount}+
              </span>
            )}
          </span>

          <span className="absolute end-3 flex items-center">
            {open1 ? (
              <img src="/images/icons/ArrowUp.svg" alt="" />
            ) : (
              <img src="/images/icons/ArrowDown.svg" alt="" />
            )}
          </span>
        </div>

        {open1 && (
          <div className="absolute z-20 w-full overflow-hidden rounded-b-lg border border-t-0 border-[#E3E8EF] bg-white">
            {SERVICE_KEYS.map((key) => {
              const selected = selectedServices.includes(key)
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleService(key)}
                  className="flex w-full items-center justify-between border-b border-[#EEF2F6] px-4 py-3 text-start last:border-b-0 cursor-pointer hover:bg-[#F8FAFC]"
                >
                  <span className="text-sm text-[#364152]">{t(key)}</span>
                  <span className="flex h-5 w-5 items-center justify-center">
                    {selected && (
                      <img src="/images/icons/true_yellow.svg" alt=""  />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </section>

      {/* The designated branch */}
      <div ref={dropdownRef2} className="relative w-full">
        {/* Label */}
        <label
          htmlFor="service-name"
          className="block text-[#364152] text-sm font-medium mb-2"
        >
          {t('The designated branch')} <span className='text-[#F25C05]'>*</span>
        </label>

        {/* Main Input */}
        <div className="relative flex items-center">
          <input
            id="service-name"
            type="text"
            placeholder={t("الفرع المخصص")}
            value={selectedCategory2?.name || ""}
            readOnly
            onClick={() => setOpen2((prev) => !prev)}
            className="w-full h-11 px-3 pe-10 border border-[#C8C8C8] focus:border-primary bg-white text-sm text-[#364152] placeholder:text-[#9AA4B2] rounded-3px outline-none transition-colors duration-200 cursor-pointer"
          />

          <span
            onClick={() => setOpen2((prev) => !prev)}
            className="absolute end-3 cursor-pointer transition-transform duration-200"
          >
            {open2 ? (
              <img src="/images/icons/ArrowUp.svg" alt="up" />
            ) : (
              <img src="/images/icons/ArrowDown.svg" alt="down" />
            )}
          </span>
        </div>

        {/* Dropdown */}
        <AnimatePresence>
          {open2 && (
            <main className="absolute z-20 w-full bg-white border border-[#CDD5DF] border-t-0 max-h-40 overflow-y-auto">
              <section className="px-2 py-2">
                <header className='flex justify-between'>
                  <h1 className='text-[#364152] text-base font-medium'>{t('Selected Services')} (5)</h1>
                  <p className='border border-[#059669] px-2 py-1 bg-[#DEFFF5] text-[#059669] text-sm font-normal rounded-full'>{t('Selection made')}</p>
                </header>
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


      {/* Full Name */}
      <section className="w-full">
        <label className="block text-[#364152] text-sm font-medium mb-2">
          {t("Full Name")} <span className='text-[#F25C05]'>*</span>
        </label>
        <input
          type="text"
          placeholder={t("Full Name")}
          className="w-full h-11 px-3 border border-[#C8C8C8] focus:border-primary bg-white text-sm text-[#364152] placeholder:text-[#9AA4B2] rounded-3px outline-none transition-colors duration-200"
        />
      </section>

      {/* Job Title and Specialization */}
      <section className="w-full">
        <label className="block text-[#364152] text-sm font-medium mb-2">
          {t("Job Title and Specialization")} <span className='text-[#F25C05]'>*</span>
        </label>
        <input
          type="text"
          placeholder={t("Job Title and Specialization")}
          className="w-full h-11 px-3 border border-[#C8C8C8] focus:border-primary bg-white text-sm text-[#364152] placeholder:text-[#9AA4B2] rounded-3px outline-none transition-colors duration-200"
        />
      </section>

      {/* Language Selection */}
      <div ref={dropdownRef3} className="relative w-full col-span-2">
        {/* Label */}
        <label
          htmlFor="language-select"
          className="block text-[#364152] text-sm font-medium mb-2"
        >
          {t('Language Selection')} <span className='text-[#F25C05]'>*</span>
        </label>

        {/* Main Input */}
        <div className="relative flex items-center">
          <input
            id="language-select"
            type="text"
            placeholder={t("Language")}
            value={selectedCategory3?.name || ""}
            readOnly
            onClick={() => setOpen3((prev) => !prev)}
            className="w-full h-11 px-3 pe-10 border border-[#C8C8C8] focus:border-primary bg-white text-sm text-[#364152] placeholder:text-[#9AA4B2] rounded-3px outline-none transition-colors duration-200 cursor-pointer"
          />

          <span
            onClick={() => setOpen3((prev) => !prev)}
            className="absolute end-3 cursor-pointer transition-transform duration-200"
          >
            {open3 ? (
              <img src="/images/icons/ArrowUp.svg" alt="up" />
            ) : (
              <img src="/images/icons/ArrowDown.svg" alt="down" />
            )}
          </span>
        </div>

        {/* Dropdown */}
        <AnimatePresence>
          {open3 && (
            <main className="absolute z-20 w-full bg-white border border-[#CDD5DF] border-t-0 max-h-40 overflow-y-auto">
              <section className="px-2 py-2">
                {categories3.map((cat) => (
                  <div key={cat}>
                    <div
                      onClick={() => {
                        setSelectedCategory3({ name: cat });
                        setOpen3(false);
                      }}
                      className="flex justify-between mt-3 cursor-pointer items-center"
                    >
                      <p className="text-[#364152] text-sm font-medium">
                        {cat}
                      </p>

                      <input
                        type="checkbox"
                        checked={selectedCategory3?.name === cat}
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

    </main>
  )
}

export default Form