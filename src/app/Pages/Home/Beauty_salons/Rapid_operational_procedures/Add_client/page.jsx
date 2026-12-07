"use client"
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next';
import Add_customer from './Dialog/Add_customer';
import Add_service from './Dialog/Add_service';
import { useRouter } from 'next/navigation';

function Add_clientPage() {
  const { t } = useTranslation();
  const router = useRouter()

  const [open1, setOpen1] = useState(false);
  const [selected1, setSelected1] = useState(null);
  const [searchValue1, setSearchValue1] = useState("");
  const dropdownRef1 = useRef(null);
  const optionCustomer = ["1", "2"];


  const [open2, setOpen2] = useState(false);
  const [selected2, setSelected2] = useState(null);
  const [searchValue2, setSearchValue2] = useState("");


  const [openAddCustomer, setOpenAddCustomer] = useState(false);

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
    <MainLayout>
      <h1 className='text-[#364152] text-2xl font-medium'>{t('Add a client without prior booking')}</h1>

      <main className='border border-[#E6E6E6] p-8 rounded-3px mt-6'>
        <section className='grid grid-cols-2 gap-4'>
          {/* customer */}
          <div ref={dropdownRef1} className="relative">
            <label className="text-[#28292A] text-sm font-medium block mb-2"> {t("The customer chose")} </label>

            <div className="relative flex items-center">

              <input
                type="text"
                placeholder={t("The customer chose")}
                value={searchValue1 || selected1 || ""}
                onClick={() => setOpen1(true)}
                onChange={(e) => {
                  setSearchValue1(e.target.value);
                  setOpen1(true);
                  setSelected1(null);
                }}
                className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
              />

              <span className="absolute left-3 cursor-pointer"onClick={() => setOpen1(true)}>
                {open1 ? (
                  <img src="/images/icons/ArrowUp.svg" alt="up" />
                ) : (
                  <img src="/images/icons/ArrowDown.svg" alt="down" />
                )}
              </span>

            </div>

            {open1 && (
              <>
              <ul className="absolute top-full left-0 w-full bg-white border border-[#CDD5DF] rounded-3px shadow-md z-50 max-h-48 overflow-y-auto">
                <>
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
                  
                </>
                <button 
                  className="p-3 bg-primary cursor-pointer w-full flex justify-center items-center gap-2" 
                  onClick={() => setOpenAddCustomer(true)}
                >
                  <span><img src="/images/icons/AddIcon.svg" alt="" /></span>
                  <span className='text-white'>{t('Add client')}</span>
                </button>

              </ul>
              
              </>
            )}

          </div>
          
          {/* Choose the service and expert */}
          <div  className="relative">
            <label className="text-[#28292A] text-sm font-medium block mb-2"> {t("Choose the service and expert")} </label>

            <div className="relative flex items-center">

              <input
                type="text"
                placeholder={t("Choose the service and expert")}
                value={searchValue2 || selected2 || ""}
                onClick={() => setOpen2(true)}
                onChange={(e) => {
                  setSearchValue2(e.target.value);
                  setOpen2(true);
                  setSelected2(null);
                }}
                className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
              />

              <span className="absolute left-3 cursor-pointer"  onClick={() => setOpen2(true)}>
                {open2 ? (
                  <img src="/images/icons/ArrowUp.svg" alt="up" />
                ) : (
                  <img src="/images/icons/ArrowDown.svg" alt="down" />
                )}
              </span>

            </div>

          

          </div>

        </section>


        {/* note */}
        <section className='bg-[#EDEDED] p-3 mt-6 rounded-3px'>
          <h1 className='text-[#364152] text-base font-medium'>{t('Preview the queue')} : </h1>
          <div className='flex justify-between mt-2'>
            <p className='text-base font-normal'>
              <span className='text-[#697586]'>{t('Appointed position')} : </span>
              <span className='text-primary'> 3 رقم </span>
            </p>
            <p className='text-base font-normal'>
              <span className='text-[#697586]'>{t('Expected waiting time')} : </span>
              <span className='text-primary'>  حوالي 85 دقيقة</span>
            </p>
          </div>
        </section>

        <hr className="border-px border-[#CDD5DF] my-4" />

        {/* btn */}
        <section className='flex justify-between gap-4 mt-6 '>
          <button onClick={() => router.back()} className='w-[20%] h-14  border border-[#697586] text-[#697586] text-base font-medium rounded-3px hover:opacity-90 transition-opacity cursor-pointer'>
            {t('Return')}
          </button>
          <button className='w-[25%] h-14 bg-primary text-white text-base font-medium rounded-3px hover:opacity-90 transition-opacity cursor-pointer'>
            {t('Enter the waiting list')}
          </button>
        </section>

      </main>

      <Add_customer open={openAddCustomer} setOpen={setOpenAddCustomer} />
      <Add_service open ={open2} setOpen={setOpen2} />

    </MainLayout>
  )
}

export default Add_clientPage