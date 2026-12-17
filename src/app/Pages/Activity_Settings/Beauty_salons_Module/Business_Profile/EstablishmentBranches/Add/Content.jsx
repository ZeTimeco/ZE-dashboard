'use client'
import { AnimatePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

function Content() {
  const {t} = useTranslation()

  
  const [open1, setOpen1] = useState(false);
  const dropdownRef1 = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const categories = ["sss", "aaasss"];


  useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef1.current && !dropdownRef1.current.contains(event.target)) { setOpen1(false); }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, []);
  
  const inputClassName2 = "w-5 h-5 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";
  
  return (
    <main className='flex flex-col gap-3'>
      {/* Branch Name */}
      <section className=" w-full">
        <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("Branch Name")} *</label>
        <input
          type="text"
          placeholder={t("Enter the branch name")}
          className="w-full h-11 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
        />
      </section>

      {/* Street Address and City */}
      <section className=" w-full">
        <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("Street Address and City")} * </label>
        <input
          type="text"
          placeholder={t("Write the title")}
          className="w-full h-11 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
        />
      </section>

      {/*  */}
      <div ref={dropdownRef1} className="relative mt-3">
        {/* Label */}
        <label
          htmlFor="service-name"
          className="text-[#28292A] text-sm font-medium block mb-2"
        >
          {t("Service Type")} *
        </label>

        {/* Main Input */}
        <div className="relative flex items-center">
          <input
            id="service-name"
            type="text"
            placeholder={t("Service Type")}
            value={selectedCategory?.name || ""}
            readOnly
            onClick={() => setOpen1((prev) => !prev)}
            className="w-full h-11 p-3 border border-[#CDD5DF] focus:border-primary text-sm text-[#7d8d84] rounded-3px outline-none transition-colors duration-200 cursor-pointer"
          />

          <span
            onClick={() => setOpen1((prev) => !prev)}
            className="absolute left-3 cursor-pointer transition-transform duration-200"
          >
            {open1 ? (
              <img src="/images/icons/ArrowUp.svg" alt="up" />
            ) : (
              <img src="/images/icons/ArrowDown.svg" alt="down" />
            )}
          </span>
        </div>

        {/* Dropdown */}
        <AnimatePresence>
          {open1 && (
            <main className="absolute z-20 w-full bg-white border border-[#CDD5DF] border-t-0 max-h-40 overflow-y-auto">
              <section className="px-2 py-2">
                <header className='flex justify-between'>
                  <h1 className='text-[#364152] text-base font-medium'>{t('Selected Services')} (5)</h1>
                  <p className='border border-[#059669] px-2 py-1 bg-[#DEFFF5] text-[#059669] text-sm font-normal rounded-full'>{t('Selection made')}</p>
                </header>
                {/* Categories */}
                {categories.map((cat) => (
                  <div key={cat}>
                    <div
                      onClick={() => {
                        setSelectedCategory({ name: cat });
                        setOpen1(false);
                      }}
                      className="flex justify-between mt-3 cursor-pointer items-center"
                    >
                      <p className="text-[#364152] text-sm font-medium">
                        {cat}
                      </p>

                      <input
                        type="checkbox"
                        checked={selectedCategory?.name === cat}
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

export default Content