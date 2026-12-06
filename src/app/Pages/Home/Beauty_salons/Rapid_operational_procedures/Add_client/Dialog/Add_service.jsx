import { Dialog } from '@mui/material'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

function Add_service({open , setOpen}) {
  const {t} = useTranslation()
  const inputClassName = "w-5 h-5 appearance-none border border-gray-300 rounded-md bg-white cursor-pointer relative checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";

    const [open1, setOpen1] = useState(false);
    const [selected1, setSelected1] = useState(null);
    const [searchValue1, setSearchValue1] = useState("");
    const dropdownRef1 = useRef(null);
    const optionCustomer = ["1", "2"];
    
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef1.current &&  !dropdownRef1.current.contains(event.target)) {setOpen1(false);}
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, []);

    const filteredOptions = optionCustomer.filter((opt) =>
      opt.toLowerCase().includes(searchValue1.toLowerCase())
    );
  

  return (
    <>
      <Dialog
        open={open}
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
        
        <h1 className='text-[#364152] text-xl font-semibold px-4 '>{t('Choosing the service and expert')}</h1>
  
        <main className='border border-[#E6E6E6] p-2 rounded-3px mt-6 w-full'>
  
          <section className='flex flex-col gap-4 w-full '>
            <input
              type="text"
              placeholder={t("Search")}
              className="w-full h-10 px-3 text-sm border border-[#C8C8C8] rounded-3px outline-none focus:border-primary text-[#364152] placeholder:text-[#9A9A9A]"
            />

            <div className='border border-[#C8C8C8] p-2 rounded-3px '>
              <header className='flex justify-between mb-4'>
                <h1 className='text-[#364152] text-base font-medium'>{t('Selected services')} (2) </h1>
                <p className='w-fit px-2 border border-[#34C759] bg-[#E8FFEE] text-[#34C759] rounded-full'>تم الاختيار</p>
              </header>

              <div className='flex justify-between'>
                <div className=' font-normal'>
                  <p className='text-[#364152] text-sm '>تنظيف البشرة</p>
                  <p className='text-[#697586] text-xs'>تعيين الخبير لهذه الخدمة</p>
                </div>
                <input type="checkbox" className={inputClassName} />
              </div>

              {/*  */}
              <div ref={dropdownRef1} className="relative mt-3">
                <div className="relative flex ">

                  <input
                    type="text"
                    placeholder={t("The customer chose")}
                    className='outline-0'
                    value={searchValue1 || selected1 || ""}
                    onClick={() => setOpen1(true)}
                    onChange={(e) => {
                      setSearchValue1(e.target.value);
                      setOpen1(true);
                      setSelected1(null);
                    }}
                  />

                  <span 
                    onClick={() => {
                      setOpen1(true);
                    }}
                    className="absolute left-0 cursor-pointer"
                  >
                    {open1 ? (
                      <img src="/images/icons/ArrowUp.svg" alt="up" />
                    ) : (
                      <img src="/images/icons/ArrowDown.svg" alt="down" />
                    )}
                  </span>

                </div>

                {open1 && (
                  <ul className="absolute top-full left-0 w-full bg-white border border-[#CDD5DF] rounded-3px shadow-md z-50  overflow-y-auto">
                      {filteredOptions.length > 0 ? (
                        filteredOptions.map((opt) => (
                          <li
                            key={opt}
                            onClick={() => {
                              setSelected1(opt);
                              setSearchValue1("");
                              setOpen1(false);
                            }}
                            className="p-3 hover:bg-[#F5F5F5] cursor-pointer"
                          >
                            {opt}
                          </li>
                        ))
                        
                      ) : (
                        <li className="p-3 text-gray-400">
                          No results found
                        </li>
                      )}
                      
                  
                  </ul>
                  
                )}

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

export default Add_service