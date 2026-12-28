'use client'
import { AnimatePresence , motion} from 'framer-motion';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import EditPage from './Edit/page';



function Content() {
  const {t} = useTranslation()

  const [open1, setOpen1] = useState(false);
  const [selected1, setSelected1] = useState(null);
  const [searchValue1, setSearchValue1] = useState("");
  const dropdownRef1 = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchCategory, setSearchCategory] = useState("");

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

  const [variable, setVariable] = useState(0)
  const [openEdit , setOpenEdit] = useState(false)
  return (
    <>
      <main className='flex flex-col gap-4 my-6'>
        <article className='border border-[#E1E1E1] p-3  flex flex-col gap-2'>
          <header className='flex justify-between'>
            <div className='flex gap-2'>
              <div className='flex items-center'>
                <p className='bg-[#D4AF3733]  w-9 h-9 flex justify-center items-center rounded-3px'>
                  <img src="/images/icons/building_yellow.svg" alt="" />
                </p>
              </div>
              <div className='flex flex-col gap-px'>
                <h1 className='text-[#364152] text-base font-medium'>فرع غاليريا مول الفاخر</h1>
                <h3 className='text-[#939393] text-sm font-normal'>شارع العليا، غاليريا مول بوابة 2، الرياض</h3>
              </div>
              {/* The branch is active. */}
              {variable === 1 && (
                <div>
                  <p className=' px-2 py-1 bg-primary text-white text-sm font-normal rounded-full flex items-center'>{t('The branch is active.')}</p>
                </div>
              )}
              
            </div>
            <div>
              <p className='border border-[#059669] px-2 py-1 bg-[#DEFFF5] text-[#059669] text-sm font-normal rounded-full'>يعمل</p>
            </div>
          </header>

          <section className='grid grid-cols-2 bg-[#FFFCF4] border border-[#FAEFD1] rounded-3px py-3 px-2'>
            <div className='flex gap-2'>
              <p><img src="/images/icons/call_yellow.svg" alt="" /></p>
              <h3 className='text-[#364152] text-base font-normal'>5223366554125+</h3>
            </div>

            <div className='flex gap-2'>
              <p><img src="/images/icons/clock-yellow.svg" alt="" className='w-5 h-5' /></p>
              <h3 className='text-[#364152] text-base font-normal'>10:00 - 22:00</h3>
            </div>

          </section>

          <section className='border border-[#F5DFA3] rounded-3px px-2 py-3'>
            <div  className='flex justify-between'>
              <div className='flex gap-px'>
                <span><img src="/images/icons/manager_yellow.svg" alt="" /></span>
                <h4 className='text-[#364152] text-base font-normal'>{t('Branch Manager')}</h4>
              </div>
              <div>
                <p className='px-2 py-1 bg-[#FAEFD1] text-primary text-sm font-normal rounded-full'>فهد الزهراني</p>
              </div>
            </div>

            <div>
              <div ref={dropdownRef1} className="relative mt-3">

                {/* Main Input */}
                <div className="relative flex items-center ">
                  <input
                    type="text"
                    placeholder={t("Service name")}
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
                    <main className="absolute z-20  mb-5  w-full bg-white border border-[#CDD5DF] border-t-0 max-h-40 overflow-y-auto">
                      <section className="px-4 py-2 ">

                        {/* Search */}
                        <input
                          type="text"
                          placeholder={t("Search")}
                          value={searchCategory}
                          onChange={(e) => setSearchCategory(e.target.value)}
                          className="w-full h-10 px-3 text-sm border border-[#C8C8C8] rounded-3px outline-none focus:border-primary text-[#364152] placeholder:text-[#9A9A9A]"
                        />

                        {/* Categories */}
                        {categories
                          .filter((cat) =>
                            cat.toLowerCase().includes(searchCategory.toLowerCase())
                          )
                          .map((cat, index, arr) => (
                            <div key={cat}>
                              <div
                                onClick={() => {
                                  setSelectedCategory({
                                    name: cat,
                                  });
                                  setSearchCategory("");
                                  setOpen1(false);
                                }}
                                className="flex justify-between mt-3 cursor-pointer items-center "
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

                              {/* Hide last divider */}
                              {index !== arr.length - 1 && (
                                <hr className="border-px border-[#CDD5DF] my-2" />
                              )}
                            </div>
                          ))}

                        {/* Empty State */}
                        {categories.filter((cat) =>
                          cat.toLowerCase().includes(searchCategory.toLowerCase())
                        ).length === 0 && (
                          <p className="text-sm text-[#9A9A9A] text-center py-3">
                            {t("No results found")}
                          </p>
                        )}
                      </section>
                    </main>
                  )}
                </AnimatePresence>
              </div>

              <p className="text-[#A9A9A9] text-sm font-normal mt-1">
                {t("The branch manager has the authority to organize shifts, manage the waiting list, and oversee full daily operations.")}
              </p>
            </div>

          </section>

          {/* btn */}
          <section className='flex justify-between'>
            <div className='flex gap-4'>
              {variable === 0 && (
                <button
                  type="button"
                  onClick={() => setVariable(1)}
                  className='border border-[#EAEAEA] bg-[#EAEAEA] text-[#A8A8A8] text-sm font-normal h-10 px-4 rounded-3px cursor-pointer'
                >
                  {t('Set as active')}
                </button>
              )}
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className='border border-primary bg-[#FAEFD1] text-primary text-sm font-normal h-10 px-4 rounded-3px cursor-pointer transition-colors duration-200 hover:bg-primary/15'
              >
                {t('Working hours')}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className='border border-[#4B9A5E] bg-[#E7FFED] text-[#4B9A5E] text-sm font-normal h-10 px-4 rounded-3px cursor-pointer transition-colors duration-200 hover:bg-[#4B9A5E]/15'
              >
                {t('Delivery fees')}
              </motion.button>
            </div>
            <div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={()=>setOpenEdit(true)}              
                className='flex gap-2 items-center cursor-pointer'
              >
                <span><img src="/images/icons/EditYellow.svg" alt="" /></span>
                <h4 className='text-primary text-base font-medium'>{t('Edit Branch')}</h4>
              </motion.button>
            </div>
          </section>

        </article>
      </main>


      <EditPage open={openEdit} setOpen={setOpenEdit}/>
    </>
  )
}

export default Content