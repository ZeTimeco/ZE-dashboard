'use client'
import { Dialog } from '@mui/material'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { countryCodes } from '@/data/countryCodes'

function Add_customer({open , setOpen}) {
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
  return (
    <>
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: { overflow: 'visible' },
      }}
    >

      {/* header */}
      <header className="flex justify-end px-6 mt-6">
        <button
          onClick={()=>setOpen(false)}
          className="border border-[#CDD5DF] w-12 h-12 rounded-[100px] flex justify-center items-center cursor-pointer"
        >
          <img src="/images/icons/xx.svg" alt="" className="w-6 h-6" />
        </button>
      </header>
      
      <h1 className='text-[#364152] text-xl font-semibold px-4 '>{t('Add a new client')}</h1>

      <main className='border border-[#E6E6E6] p-2 rounded-3px mt-6 w-full'>

        <section className='flex flex-col gap-4 w-full '>
          {/* Customer's full name */}
          <div className=" w-full">
            <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("Customer's full name")} </label>
            <input
              type="text"
              placeholder={t("Write the customer's full name")}
              className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
            />
          </div>

          {/* Email */}
          <div className=" w-full">
            <label className="text-[#28292A] text-sm font-medium mb-2 "> {t("Email")} </label>
            <input
              type="text"
              placeholder={t("Enter your email address")}
              className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
            />
          </div>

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
                  className="h-14 p-3 w-full border border-[#CDD5DF] border-l-0 rounded-3px rounded-l-none placeholder-[#9A9A9A] placeholder:text-sm outline-none transition focus:border-primary text-sm text-[#364152]"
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

          {/* btn */}
          <button className='bg-primary text-white h-14 rounded-3px cursor-pointer'>
            {t('save')}
          </button>
          
        </section>

      </main>


    </Dialog>
    </>
  )
}

export default Add_customer