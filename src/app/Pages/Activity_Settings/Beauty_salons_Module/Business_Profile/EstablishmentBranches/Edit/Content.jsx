'use client'
import { AnimatePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { countryCodes } from '@/data/countryCodes'
import TimeAndDate from './TimeAndDate'

function Content() {
  const { t, i18n } = useTranslation()
  const isLtr = i18n?.language?.startsWith('en')

  
  const [open1, setOpen1] = useState(false);
  const dropdownRef1 = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const categories = [t('Salon'), t('Home-based') , t('Salon and home-based')];

  const [open2, setOpen2] = useState(false);
  const dropdownRef2 = useRef(null);
  const [selectedCategory2, setSelectedCategory2] = useState(null);
  const categories2 = ['sara' , 'saly'];


  useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef1.current && !dropdownRef1.current.contains(event.target)) { setOpen1(false); }
        if (dropdownRef2.current && !dropdownRef2.current.contains(event.target)) { setOpen2(false); }

      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
  }, []);
  

  const [phone, setPhone] = useState('')
  const [countryCode, setCountryCode] = useState('+966')
  const [openCountry, setOpenCountry] = useState(false)
  const [searchCountry, setSearchCountry] = useState('')
  const dropdownRefCountry = useRef(null)

  const selectedCountry =
    countryCodes.find(
      (c) =>
        c.code === countryCode ||
        c.id === countryCode ||
        c.code.replace('+', '') === countryCode?.toString().replace('+', '')
    ) ||
    countryCodes.find((c) => c.id === 'sa') ||
    countryCodes[0]

  const filteredCountries = countryCodes.filter((c) => {
    const q = searchCountry.toLowerCase().trim()
    if (!q) return true
    return (
      c.code.includes(q) ||
      c.nameAr.includes(q) ||
      c.nameEn.toLowerCase().includes(q)
    )
  })

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRefCountry.current &&!dropdownRefCountry.current.contains(event.target)
      ) {
        setOpenCountry(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])


  const [dateTimeOpen, setDateTimeOpen] = useState(false)
  const [tempFromTime, setTempFromTime] = useState(null)
  const [tempToTime, setTempToTime] = useState(null)
  const [selectedTimeRange, setSelectedTimeRange] = useState('')

  const handleConfirmDateTime = () => {
    const fromStr = tempFromTime ? tempFromTime.format('HH:mm') : ''
    const toStr = tempToTime ? tempToTime.format('HH:mm') : ''
    setSelectedTimeRange([fromStr, toStr].filter(Boolean).join(' - '))
    setDateTimeOpen(false)
  }

  const [selectedGender, setSelectedGender] = useState("men");

  const options = [
    { value: "men", label: "men" },
    { value: "women", label: "women" },
    { value: "children", label: "children" },
  ];

  const inputClassName = "w-4 h-4 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";
  const inputClassName2 = "w-5 h-5 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";


  return (
    <main className='flex flex-col gap-3 mb-6'>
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

      {/* Service Type */}
      <section ref={dropdownRef1} className="relative mt-3">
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
      </section>

      {/* gender */}
      <section className="grid grid-cols-3 gap-4">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex gap-2 border rounded-3px h-10 items-center px-3 cursor-pointer transition-all
              ${
                selectedGender === option.value
                  ? "border-primary bg-primary/10"
                  : "border-[#CDD5DF] bg-white"
              }`}
          >
            <input
              type="radio"
              name="gender"
              value={option.value}
              checked={selectedGender === option.value}
              onChange={() => setSelectedGender(option.value)}
              className={inputClassName}
            />

            <span className="text-[#364152] text-base font-normal">
              {t(option.label)}
            </span>
          </label>
        ))}
      </section>

      
      {/* Mobile number & Time From - To  */}
      <section className='grid grid-cols-2 gap-4'>

        {/* Mobile number */}
        <div className="w-full flex flex-col">
          <label className="text-[#28292A] text-sm font-medium mb-2 block">
            {t("Mobile number")}
          </label>

          <div className="flex items-start w-full">
            {/* Phone Number Input */}
            <div className="flex-1">
              <input
                type="tel"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="000000000"
                className="h-11 p-3 w-full border border-[#CDD5DF] border-l-0 rounded-3px rounded-l-none placeholder-[#9A9A9A] placeholder:text-sm outline-none transition focus:border-primary text-sm text-[#364152]"
              />
            </div>

            {/* Country code dropdown */}
            <div className="relative w-[130px] sm:w-[150px] shrink-0" ref={dropdownRefCountry}>
              <div
                onClick={() => setOpenCountry(!openCountry)}
                className="h-11 px-3 flex items-center justify-between border border-[#CDD5DF] hover:border-[#9AA4B2] focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20 rounded-3px rounded-r-none cursor-pointer bg-white transition-all duration-200 select-none"
              >
                <span className="truncate">
                  {selectedCountry ? (
                    <span className="flex items-center gap-2 text-[#364152] text-sm">
                      <img
                        src={`https://flagcdn.com/w40/${selectedCountry.id}.png`}
                        alt={selectedCountry.nameEn}
                        className="w-5 h-3.5 object-cover rounded-xs border border-gray-200 shrink-0"
                        loading="lazy"
                      />
                      <span dir="ltr">{selectedCountry.code}</span>
                    </span>
                  ) : (
                    <span className="text-[#9A9A9A]">{t("Select") || "اختار"}</span>
                  )}
                </span>
                <span className={`cursor-pointer transition-transform duration-200 shrink-0 ${openCountry ? 'rotate-180' : ''}`}>
                  <img src="/images/icons/ArrowDown.svg" alt="toggle" />
                </span>
              </div>

              {openCountry && (
                <div className="absolute right-full mr-1 top-0 w-[260px] max-w-[90vw] border border-[#C8C8C8] bg-white rounded-3px shadow-xl z-50 overflow-hidden">
                  {/* Search box */}
                  <div className="p-2 border-b border-gray-100 bg-[#FAFAFA]">
                    <input
                      type="text"
                      autoFocus
                      placeholder={t("Search") || "بحث..."}
                      value={searchCountry}
                      onChange={(e) => setSearchCountry(e.target.value)}
                      className="w-full h-9 px-3 text-xs sm:text-sm bg-white border border-[#C8C8C8] rounded-3px outline-none focus:border-primary text-[#364152] placeholder-[#9A9A9A]"
                    />
                  </div>

                  {/* Countries list */}
                  <ul className="max-h-52 overflow-y-auto">
                    {filteredCountries.length > 0 ? (
                      filteredCountries.map((c) => (
                        <li
                          key={c.id}
                          onClick={() => {
                            setCountryCode(c.code)
                            setSearchCountry('')
                            setOpenCountry(false)
                          }}
                          className={`px-3 py-2.5 hover:bg-[#F5F5F5] cursor-pointer flex items-center justify-between transition-colors text-sm ${
                            (countryCode === c.code || selectedCountry?.id === c.id)
                              ? 'bg-primary/10 text-primary font-medium'
                              : 'text-[#364152]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 truncate">
                            <img
                              src={`https://flagcdn.com/w40/${c.id}.png`}
                              alt={c.nameEn}
                              className="w-5 h-3.5 object-cover rounded-xs border border-gray-200 shrink-0"
                              loading="lazy"
                            />
                            <span className="truncate">
                              {i18n?.language === 'en' ? c.nameEn : c.nameAr}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-gray-500 shrink-0 ml-2" dir="ltr">
                            {c.code}
                          </span>
                        </li>
                      ))
                    ) : (
                      <li className="p-4 text-center text-xs text-gray-400">
                        {t("No entries to show") || "لا توجد نتائج"}
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Time From - To */}
        <div className="w-full flex flex-col">
          <label className="text-[#28292A] text-sm font-medium mb-2 block">
            {t("Daily working hours")} *
          </label>
          <input
            type="text"
            readOnly
            value={selectedTimeRange}
            placeholder={t("Daily working hours")}
            onClick={() => setDateTimeOpen(true)}
            className="w-full h-11 p-3 border border-[#CDD5DF] focus:border-primary text-sm text-[#7d8d84] rounded-3px outline-none cursor-pointer transition-colors duration-200"
          />
        </div>
        
      </section>

      {/* Appointing an employee as a branch manager */}
      <section className='border border-primary bg-[#FDF7E8] p-3 rounded-3px'>

        <div ref={dropdownRef2} className="relative mt-3">
          {/* Label */}
          <label
            htmlFor="service-name"
            className="text-[#364152] text-sm font-medium block mb-2"
          >
            {t('Appointing an employee as a branch manager')} <span className='text-[#F25C05]'>*</span>

          </label>

          {/* Main Input */}
          <div className="relative flex items-center">
            <input
              id="service-name"
              type="text"
              placeholder={t("Service Type")}
              value={selectedCategory2?.name || ""}
              readOnly
              onClick={() => setOpen2((prev) => !prev)}
              className="w-full h-11 p-3 border border-[#CDD5DF] bg-white  focus:border-primary text-sm text-[#364152] rounded-3px outline-none transition-colors duration-200 cursor-pointer"
            />

            <span
              onClick={() => setOpen2((prev) => !prev)}
              className="absolute left-3 cursor-pointer transition-transform duration-200"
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
        <h4 className='text-[#646464] text-xs font-normal mt-2'>{t('The designated member is responsible for managing work shifts, the waiting queue, and the branch’s operational processes.')}</h4>

      </section>

      {/* Branch operational status */}
      <section className='bg-[#EEF2F6] border border-[#D3D3D3] rounded-3px p-3 flex justify-between'>
        <div className='flex flex-col gap-1'>
          <h1 className='text-[#364152] text-sm font-medium'>{t('Branch operational status')}</h1>
          <h5 className='text-[#939393] text-xs font-normal'>{t('Active branches appear automatically in the customer booking app.')}</h5>
        </div>
        <div className='flex items-center'>
          <input type="checkbox" name="" className={inputClassName2} />
        </div>
      </section>







      <TimeAndDate
        dateTimeOpen={dateTimeOpen}
        setDateTimeOpen={setDateTimeOpen}
        isLtr={isLtr}
        tempFromTime={tempFromTime}
        setTempFromTime={setTempFromTime}
        tempToTime={tempToTime}
        setTempToTime={setTempToTime}
        handleConfirmDateTime={handleConfirmDateTime}
      />



    </main>
  )
}

export default Content