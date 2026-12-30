'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { countryCodes } from '@/data/countryCodes'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: 'easeOut' },
  },
}

const dropdownVariants = {
  hidden: { opacity: 0, y: -6, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.16, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.98,
    transition: { duration: 0.12, ease: 'easeIn' },
  },
}

function Content({getWalkServices, formData, setFormData}) {
  const { t, i18n } = useTranslation()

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
        dropdownRefCountry.current &&
        !dropdownRefCountry.current.contains(event.target)
      ) {
        setOpenCountry(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const [open1, setOpen1] = useState(false);
  const [selected1, setSelected1] = useState(null);
  const [searchValue1, setSearchValue1] = useState("");
  const dropdownRef1 = useRef(null);
  const optionCustomer = (getWalkServices?.services || []).filter((opt) =>
    !searchValue1 || opt?.name?.toLowerCase().includes(searchValue1.toLowerCase())
  )

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef1.current && !dropdownRef1.current.contains(event.target)) { setOpen1(false); }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className='flex flex-col gap-4 mb-4'
    >
      {/* Client's Full Name */}
      <motion.section variants={sectionVariants} className="w-full">
        <label className="text-[#28292A] text-sm font-medium mb-2 block"> {t("Client's Full Name")} </label>
        <input
          type="text"
          value={formData?.customer_name || ''}
          onChange={(e) => setFormData?.((prev) => ({ ...prev, customer_name: e.target.value }))}
          placeholder={t("Client's Full Name")}
          className="w-full h-14 p-3 border border-[#CDD5DF] focus:border-primary text-sm text-[#364152] placeholder:text-[#7d8d84] rounded-3px outline-none transition-colors duration-200"
        />
      </motion.section>

      {/* Mobile number */}
      <motion.section variants={sectionVariants} className="w-full flex flex-col">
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
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, '')
                setPhone(digits)
                setFormData?.((prev) => ({
                  ...prev,
                  customer_phone: digits ? `${countryCode}${digits}` : '',
                }))
              }}
              placeholder="000000000"
              className="h-14 p-3 w-full border border-[#CDD5DF] border-l-0 rounded-3px rounded-l-none placeholder-[#9A9A9A] placeholder:text-sm outline-none transition-colors duration-200 focus:border-primary text-sm text-[#364152]"
            />
          </div>

          {/* Country code dropdown */}
          <div className="relative w-[130px] sm:w-[150px] shrink-0" ref={dropdownRefCountry}>
            <div
              onClick={() => setOpenCountry(!openCountry)}
              className="h-14 px-3 flex items-center justify-between border border-[#CDD5DF] hover:border-[#9AA4B2] focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20 rounded-3px rounded-r-none cursor-pointer bg-white transition-all duration-200 select-none"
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

            <AnimatePresence>
              {openCountry && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute right-full mr-1 top-0 w-[260px] max-w-[90vw] border border-[#C8C8C8] bg-white rounded-3px shadow-xl z-50 overflow-hidden"
                >
                  {/* Search box */}
                  <div className="p-2 border-b border-gray-100 bg-[#FAFAFA]">
                    <input
                      type="text"
                      autoFocus
                      placeholder={t("Search") || "بحث..."}
                      value={searchCountry}
                      onChange={(e) => setSearchCountry(e.target.value)}
                      className="w-full h-9 px-3 text-xs sm:text-sm bg-white border border-[#C8C8C8] rounded-3px outline-none focus:border-primary transition-colors duration-200 text-[#364152] placeholder-[#9A9A9A]"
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
                            if (phone) {
                              setFormData?.((prev) => ({
                                ...prev,
                                customer_phone: `${c.code}${phone}`,
                              }))
                            }
                          }}
                          className={`px-3 py-2.5 hover:bg-[#F5F5F5] cursor-pointer flex items-center justify-between transition-colors duration-150 text-sm ${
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.section>

      {/* Required service */}
      <motion.div variants={sectionVariants} ref={dropdownRef1} className="relative">
        <label className="text-[#28292A] text-sm font-medium block mb-2"> {t("Required service")} </label>

        <div className="relative flex items-center">
          <input
            type="text"
            placeholder={t("Required service")}
            value={searchValue1 || selected1 || ""}
            onClick={() => setOpen1(true)}
            onChange={(e) => {
              setSearchValue1(e.target.value);
              setOpen1(true);
              setSelected1(null);
              setFormData?.((prev) => ({ ...prev, service_name_ar: e.target.value }));
            }}
            className="w-full h-14 p-3 border border-[#CDD5DF] focus:border-primary text-sm text-[#7d8d84] rounded-3px outline-none transition-colors duration-200"
          />

          <span
            className="absolute left-3 cursor-pointer transition-transform duration-200"
            onClick={() => setOpen1((prev) => !prev)}
          >
            {open1 ? (
              <img src="/images/icons/ArrowUp.svg" alt="up" />
            ) : (
              <img src="/images/icons/ArrowDown.svg" alt="down" />
            )}
          </span>
        </div>

        <AnimatePresence>
          {open1 && (
            <motion.ul
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute top-full left-0 w-full  bg-white border border-[#CDD5DF] rounded-3px shadow-md z-50 max-h-48 overflow-y-auto mt-1"
            >
              {optionCustomer.length > 0 ? (
                optionCustomer.map((opt) => (
                  <li
                    key={opt?.id}
                    onClick={() => {
                      setSelected1(opt?.name);
                      setSearchValue1("");
                      setOpen1(false);
                      setFormData?.((prev) => ({ ...prev, service_name_ar: opt?.name || '' }));
                    }}
                    className="p-3 hover:bg-[#F5F5F5] cursor-pointer transition-colors duration-150"
                  >
                    {opt?.name}
                  </li>
                ))
              ) : (
                <li className="p-3 text-gray-400">
                  No results found
                </li>
              )}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.main>
  )
}

export default Content
