'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: 'easeOut' },
  },
};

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
};

function Content() {
  const {t} = useTranslation()

  const [open1, setOpen1] = useState(false);
  const [selected1, setSelected1] = useState(null);
  const [searchValue1, setSearchValue1] = useState("");
  const dropdownRef1 = useRef(null);
  const optionCustomer = ["1", "2"];
  const filteredOptions = optionCustomer.filter((opt) =>
    opt.toLowerCase().includes(searchValue1.toLowerCase())
  );

  const [open2, setOpen2] = useState(false);
  const [selected2, setSelected2] = useState(null);
  const [searchValue2, setSearchValue2] = useState("");
  const dropdownRef2 = useRef(null);
  const optionCustomer2 = ["1", "2"];
  const filteredOptions2 = optionCustomer2.filter((opt) =>
    opt.toLowerCase().includes(searchValue2.toLowerCase())
  );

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

  const inputClassName = "w-4 h-4 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";
  const inputClassName2 = "w-5 h-5 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className='flex flex-col gap-4'
    >
      {/* Service name */}
      <motion.section variants={sectionVariants}>
        <div ref={dropdownRef1} className="relative">
          <label className="text-[#28292A] text-sm font-medium block mb-2">
             {t("Service name")} * ({t('Choose from the unified guide')})
          </label>

          <div className="relative flex items-center">
            <input
              type="text"
              placeholder={t("Service name")}
              value={searchValue1 || selected1 || ""}
              onClick={() => setOpen1(true)}
              onChange={(e) => {
                setSearchValue1(e.target.value);
                setOpen1(true);
                setSelected1(null);
              }}
              className="w-full h-11 p-3 border border-[#CDD5DF] focus:border-primary text-sm text-[#7d8d84] rounded-3px outline-none transition-colors duration-200"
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

          <AnimatePresence>
            {open1 && (
              <motion.ul
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute top-full left-0 w-full bg-white border border-[#CDD5DF] rounded-3px shadow-md z-50 max-h-48 overflow-y-auto mt-1"
              >
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((opt) => (
                    <li
                      key={opt}
                      onClick={() => {
                        setSelected1(opt);
                        setSearchValue1("");
                        setOpen1(false);
                      }}
                      className="p-3 hover:bg-[#F5F5F5] cursor-pointer transition-colors duration-150"
                    >
                      {opt}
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
        </div>
        <p className='text-[#A9A9A9] text-sm font-normal mt-1'>
          {t('The names and classifications of services are standardized and officially approved on the Zetim platform to ensure the quality of the search.')}
        </p>
      </motion.section>

      {/* Classification & Category */}
      <motion.section
        variants={sectionVariants}
        className='border border-primary bg-[#FDF7E8] p-2 rounded-3px transition-all duration-200 hover:shadow-sm'
      >
        <div className='flex justify-between'>
          <h1 className='text-primary text-sm font-medium'>
            <span>{t('Classification')} :</span>
            <span>Beard & Grooming </span> 
          </h1>

          <h1 className='text-[#697586] text-sm font-medium'>
            <span>{t('Category')} :</span>
            <span>رجالي </span> 
          </h1>
        </div>
        <p className='text-[#364152] text-sm font-normal mt-1'>تغذية عميقة بالبخار لتقوية بصيلات الشعر وتنشيط الدورة الدموية.</p>
      </motion.section>

      {/* image */}
      <motion.section variants={sectionVariants}>
        <h1 className='text-[#364152] text-base font-medium'>{t('Service image')}</h1>
        <div className='w-full h-50 mt-2 overflow-hidden rounded-3px'>
          <img
            src="/images/imge background.png"
            alt=""
            className='w-full h-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]'
          />
        </div>
      </motion.section>

      {/* Service Description */}
      <motion.section variants={sectionVariants}>
        <h1 className='text-[#364152] text-base font-medium'>{t('Service Description')}</h1>
        <textarea
          placeholder={t('Enter service description')}
          rows={4}
          className="border border-[#CDD5DF] rounded-3px w-full min-h-14 p-3 mt-1 text-sm text-[#364152] placeholder:text-[#9AA4B2] outline-none resize-none focus:border-primary transition-colors duration-200"
        />
      </motion.section>

      {/* price */}
      <motion.section
        variants={sectionVariants}
        className='border border-[#CDD5DF] bg-[#EDEDED] p-3 rounded-3px flex flex-col gap-2 transition-shadow duration-200 hover:shadow-xs'
      >
        <div className='flex flex-col gap-1'>
          <h3 className='text-[#364152] text-xs font-normal'>{t('Service price')}</h3>
          <input 
            type="text" 
            className='border border-[#C8C8C8] focus:border-primary bg-white px-2 h-8 w-full rounded-3px placeholder:text-xs outline-none transition-colors duration-200' 
            placeholder={t('Service price')}
          />
        </div>

        <div className='flex flex-col gap-1'>
          <h3 className='text-[#364152] text-xs font-normal'>{t('Service duration (in minutes)')}</h3>
          <input 
            type="text" 
            className='border border-[#C8C8C8] focus:border-primary bg-white px-2 h-8 w-full rounded-3px placeholder:text-xs outline-none transition-colors duration-200'  
            placeholder={t('Service duration (in minutes)')}
          />
        </div>

        <div className='flex gap-2 items-center'>
          <p className='flex items-center'><input type="checkbox" className={inputClassName}/></p>
          <h3 className='text-[#364152] text-base font-normal'>{t('It can be served at home')}</h3>
        </div>
      </motion.section>

      {/* Staff selection */}
      <motion.div variants={sectionVariants} ref={dropdownRef2} className="relative">
        <label className="text-[#28292A] text-sm font-medium block mb-2">
          {t("Staff selection")}
        </label>

        <div className="relative flex items-center">
          <input
            type="text"
            placeholder={t("Staff selection")}
            value={searchValue2 || selected2 || ""}
            onClick={() => setOpen2(true)}
            onChange={(e) => {
              setSearchValue2(e.target.value);
              setOpen2(true);
              setSelected2(null);
            }}
            className="w-full h-11 p-3 border border-[#CDD5DF] focus:border-primary text-sm text-[#7d8d84] rounded-3px outline-none transition-colors duration-200"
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

        <AnimatePresence>
          {open2 && (
            <motion.ul
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute top-full left-0 w-full bg-white border border-[#CDD5DF] rounded-3px shadow-md z-50 max-h-48 overflow-y-auto mt-1"
            >
              {filteredOptions2.length > 0 ? (
                filteredOptions2.map((opt) => (
                  <li
                    key={opt}
                    onClick={() => {
                      setSelected2(opt);
                      setSearchValue2("");
                      setOpen2(false);
                    }}
                    className="p-3 hover:bg-[#F5F5F5] cursor-pointer transition-colors duration-150"
                  >
                    {opt}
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

      {/* Selected staff */}
      <motion.section
        variants={sectionVariants}
        className='border border-[#C8C8C8] p-3 rounded-3px transition-shadow duration-200 hover:shadow-xs'
      >
        <input 
          type="text" 
          className='border border-[#C8C8C8] focus:border-primary bg-white px-2 h-8 w-full rounded-3px placeholder:text-xs outline-none transition-colors duration-200' 
          placeholder={t('Search')}
        />

        <header className='flex justify-between mt-2'>
          <h1 className='text-[#364152] text-sm font-medium'>{t('Selected staff')}</h1>
          <p className='w-fit px-2 py-1 border border-[#34C759] bg-[#E8FFEE] text-[#34C759] text-xs font-normal rounded-full transition-transform duration-150 hover:scale-105'>تم الاختيار</p>
        </header>

        <div className='flex justify-between mt-2 rounded-3px p-1.5 -mx-1.5 hover:bg-gray-50 transition-colors duration-150'>
          <div className='text-sm'>
            <h1 className='text-[#364152] font-medium'>سارة السيد</h1>
            <h3 className='text-primary font-normal'>كبيرة مصففي الشعر</h3>
          </div>

          <div className='flex items-center'>
            <input type="checkbox" className={inputClassName2}/>
          </div>
        </div>

        <div className="border border-[#E3E8EF] my-2" />
      </motion.section>
    </motion.main>
  )
}

export default Content
