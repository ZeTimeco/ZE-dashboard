"use client"
import React, { useEffect, useRef, useState } from 'react'
import UploadImages from './UploadImages'
import { useTranslation } from 'react-i18next'
import { AnimatePresence } from 'framer-motion'
import { countryCodes } from '@/data/countryCodes'
import Map from './Map'

function Content() {
  const { t, i18n } = useTranslation()
  const isLtr = i18n?.language?.startsWith('en')

  const [open1, setOpen1] = useState(false);
  const dropdownRef1 = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const categories = [t('Salon'), t('Home-based') , t('Salon and home-based')];
  useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef1.current && !dropdownRef1.current.contains(event.target)) { setOpen1(false); }
        // if (dropdownRef2.current && !dropdownRef2.current.contains(event.target)) { setOpen2(false); }

      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
  }, []);

  const [phone, setPhone] = useState('')
  const [mapOpen, setMapOpen] = useState(false)
  const [address, setAddress] = useState('')
  const [locationCoords, setLocationCoords] = useState(null)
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
  

  const inputClassName = "w-4 h-4 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";
  const inputClassName2 = "w-5 h-5 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";


  return (
    <main className='flex flex-col gap-4'>
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
        <div className="flex flex-col gap-2">
          <h1 className="flex items-center gap-2">
            <img
              src="/images/icons/tag_yellow.svg"
              alt=""
              className="w-5 h-5"
            />
            <span className="text-[#364152] text-base font-medium">
              {t("Commercial Register and Documentation Data")}
            </span>
          </h1>

          <p className="text-[#4B5565] text-sm font-normal">
            {t(
              "Officially registered commercial registration and tax identification details, in compliance with the requirements of the Ministry of Commerce and the Zakat, Tax and Customs Authority."
            )}
          </p>
        </div>

        <div className="shrink-0">
          <p className="border border-[#059669] px-3 py-1 bg-[#DEFFF5] text-[#059669] text-sm font-normal rounded-full whitespace-nowrap">
            موثق ومعتمد
          </p>
        </div>
      </header>

      <UploadImages />

      <div className='grid grid-cols-2 gap-4'>

        {/* Trade name of the establishment */}
        <section className=" w-full">
          <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("Trade name of the establishment")} *</label>
          <input
            type="text"
            placeholder={t("Trade name of the establishment")}
            className="w-full h-11 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
          />
        </section>

        {/* Classification and type of activity  */}
        <section ref={dropdownRef1} className="relative">
          {/* Label */}
          <label
            htmlFor="service-name"
            className="text-[#28292A] text-sm font-medium  "
          >
            {t("Classification and type of activity")} *
          </label>
  
          {/* Main Input */}
          <div className="relative flex items-center">
            <input
              id="service-name"
              type="text"
              placeholder={t("Classification and type of activity")}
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

        {/* Commercial Registration Number */}
        <section className=" w-full">
          <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("Commercial Registration Number")} *</label>
          <input
            type="text"
            placeholder={t("Commercial Registration Number")}
            className="w-full h-11 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
          />
        </section>

        {/* VAT Number */}
        <section className=" w-full">
          <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("VAT Number")} *</label>
          <input
            type="text"
            placeholder={t("VAT Number")}
            className="w-full h-11 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
          />
        </section>

      {/* Mobile number */}
      <section className="w-full flex flex-col">
        <label className="text-[#28292A] text-sm font-medium mb-1 ">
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
      </section>

      {/* Official Email*/}
      <section className=" w-full">
        <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("VAT Number")} *</label>
        <input
          type="email"
          placeholder='concierge@zetimebeauty.com'
          className="w-full h-11 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
        />
      </section>

      {/* The City*/}
      <section className=" w-full">
        <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("The City")} *</label>
        <input
          type="email"
          placeholder={t('The City')}
          className="w-full h-11 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
        />
      </section>

      {/* The CityAddress and Street */}
      <section className="w-full">
        <label className="block text-[#28292A] text-sm font-medium mb-2">
          {t("Address and Street")} *
        </label>

        <div
          onClick={() => setMapOpen(true)}
          className="relative cursor-pointer"
        >
          <input
            type="text"
            readOnly
            value={address}
            placeholder={t("Address and Street")}
            className="w-full h-11 pe-10 ps-3 border border-[#CDD5DF] text-sm text-[#364152] placeholder:text-[#7d8d84] rounded-3px outline-none cursor-pointer"
          />

          <img
            src="/images/icons/location.svg"
            alt=""
            className="absolute end-3 top-1/2 -translate-y-1/2 w-5 h-5"
          />
        </div>
      </section>

      <Map
        open={mapOpen}
        setOpen={setMapOpen}
        initialLocation={
          locationCoords ? { ...locationCoords, address } : { address }
        }
        onSelectLocation={({ lat, lng, address: selectedAddr }) => {
          setLocationCoords({ lat, lng })
          setAddress(selectedAddr)
        }}
      />

      {/* General overview of the organization */}
      <section className="w-full col-span-2 ">
        <label className="block text-[#28292A] text-sm font-medium mb-2">
          {t("General overview of the organization")} *
        </label>

        <textarea
          placeholder={t("General overview of the organization")}
          rows={4}
          className="w-full min-h-15 p-3 border border-[#CDD5DF] text-sm text-[#364152] rounded-3px outline-none resize-y placeholder:text-[#7d8d84] focus:border-primary"
        />
      </section>


      </div>
      
    </main>
  )
}

export default Content