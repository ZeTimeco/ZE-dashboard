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

function Content({getcatalog, search = "", setSearch, getteam, teamSearch = "", setTeamSearch}) {
  const {t} = useTranslation()

  const [open1, setOpen1] = useState(false);
  const [selected1, setSelected1] = useState(null);
  const [searchValue1, setSearchValue1] = useState("");
  const dropdownRef1 = useRef(null);


  const [open2, setOpen2] = useState(false);
  const [selected2, setSelected2] = useState([]);
  const [searchValue2, setSearchValue2] = useState("");
  const dropdownRef2 = useRef(null);
  const teamList = Array.isArray(getteam)
    ? getteam
    : getteam?.team || getteam?.stylists || getteam?.members || getteam?.data || [];

  const handleToggleStaff = (member) => {
    setSelected2((prev) => {
      const exists = prev.some((s) => s?.id === member?.id);
      return exists ? prev.filter((s) => s?.id !== member?.id) : [...prev, member];
    });
    setSearchValue2("");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef1.current && !dropdownRef1.current.contains(event.target)) { setOpen1(false); }
      if (dropdownRef2.current && !dropdownRef2.current.contains(event.target)) { setOpen2(false); }
    };
    document.addEventListener("mousedown", handleClickOutside);
    const handleSelectCatalog = (cat) => {
    const isAlreadySelected = selected1?.id === cat?.id;
    setSelected1(isAlreadySelected ? null : cat);
    setSearchValue1("");
    if (!isAlreadySelected) {
      setOpen1(false);
    }
  };

  return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const inputClassName = "w-4 h-4 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";
  const inputClassName2 = "w-5 h-5 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";

  const handleSelectCatalog = (cat) => {
    const isAlreadySelected = selected1?.id === cat?.id;
    setSelected1(isAlreadySelected ? null : cat);
    setSearchValue1("");
    if (!isAlreadySelected) {
      setOpen1(false);
    }
  };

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
              value={searchValue1 || selected1?.name || ""}
              onClick={() => setOpen1(true)}
              onChange={(e) => {
                setSearchValue1(e.target.value);
                setSearch?.(e.target.value);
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
              <main className='border border-[#CDD5DF] border-t-0 h-50 overflow-y-auto'>
                <section className='px-4 py-2'>
                  <input
                    type="text"
                    placeholder={t("Search")}
                    value={search}
                    onChange={(e) => setSearch?.(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#C8C8C8] rounded-3px outline-none focus:border-primary text-[#364152] placeholder:text-[#9A9A9A]"
                  />
                  {getcatalog?.catalog?.map((cat) => {
                    const isSelected = selected1?.id === cat?.id;
                    return (
                      <main key={cat?.id}>
                        <div
                          onClick={() => handleSelectCatalog(cat)}
                          className='flex justify-between mt-3 cursor-pointer'
                        >
                          <div className='font-medium'>
                            <p className='text-[#364152] text-sm'>{cat?.name}</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className={inputClassName2}
                          />
                        </div>
                        <hr className="border-px border-[#CDD5DF] my-2" />
                      </main>
                    );
                  })}
                  
                </section>
                
              
              </main>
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
            value={searchValue2 || (selected2.length > 0 ? selected2.map((s) => s?.name).join('، ') : "")}
            onClick={() => setOpen2(true)}
            onChange={(e) => {
              setSearchValue2(e.target.value);
              setTeamSearch?.(e.target.value);
              setOpen2(true);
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
            <main className='border border-[#CDD5DF] border-t-0 h-50 overflow-y-auto'>
              <section className='px-4 py-2'>
                <input 
                  type="text" 
                  value={teamSearch}
                  onChange={(e) => setTeamSearch?.(e.target.value)}
                  className='border border-[#C8C8C8] focus:border-primary bg-white px-2 h-8 w-full rounded-3px placeholder:text-xs outline-none transition-colors duration-200' 
                  placeholder={t('Search')}
                />

                <header className='flex justify-between mt-2'>
                  <h1 className='text-[#364152] text-sm font-medium'>{t('Selected staff')}</h1>
                  {selected2.length > 0 && (
                    <p className='w-fit px-2 py-1 border border-[#34C759] bg-[#E8FFEE] text-[#34C759] text-xs font-normal rounded-full transition-transform duration-150 hover:scale-105'>
                      تم الاختيار ({selected2.length})
                    </p>
                  )}
                </header>

                {teamList.map((member) => {
                  const isSelected = selected2.some((s) => s?.id === member?.id);
                  return (
                    <div key={member?.id}>
                      <div
                        onClick={() => handleToggleStaff(member)}
                        className='flex justify-between mt-2 rounded-3px p-1.5 -mx-1.5 hover:bg-gray-50 transition-colors duration-150 cursor-pointer'
                      >
                        <div className='text-sm'>
                          <h1 className='text-[#364152] font-medium'>{member?.name}</h1>
                          <h3 className='text-primary font-normal'>{member?.title || member?.role}</h3>
                        </div>

                        <div className='flex items-center'>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className={inputClassName2}
                          />
                        </div>
                      </div>

                      <div className="border border-[#E3E8EF] my-2" />
                    </div>
                  );
                })}
              </section> 
                
            </main>
          )}
        </AnimatePresence>
      </motion.div>

    
    </motion.main>
  )
}

export default Content
