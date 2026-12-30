'use client'
import { AnimatePresence ,motion } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { getDashboardThunk, OpenBranchThunk } from '@/redux/slice/Home/HomeSlice';

function TitleOfServicesPage({getDashboard}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);
  
    const extractOptions = [
      { key: "open", label: t("open"), color: "bg-green-500" },
      { key: "closed", label: t("closed"), color: "bg-yellow-400" },
    ];
    const [selectedKey, setSelectedKey] = useState(extractOptions[0].key);
    const selectedOption = extractOptions.find((item) => item.key === selectedKey) || extractOptions[0];

    useEffect(() => {
      const isClosed =
        getDashboard?.current_branch?.emergency_closure ??
        getDashboard?.emergency_closure;
      if (typeof isClosed === 'boolean') {
        setSelectedKey(isClosed ? 'closed' : 'open');
      }
    }, [getDashboard]);

    const handleStatusChange = async (item) => {
      const prevKey = selectedKey;
      setSelectedKey(item.key);
      setOpen(false);
      try {
        await dispatch(OpenBranchThunk(item.key === 'closed')).unwrap();
        dispatch(getDashboardThunk());
      } catch (error) {
        setSelectedKey(prevKey);
        console.error('Error updating branch status:', error);
      }
    };
  
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
  

  return (
    <>
      <header className='flex justify-between'>

        {/*  */}
        <div className='flex gap-4'>

          <div className='relative w-fit h-14 bg-primary text-white rounded-3px flex items-center p-2.5'>
            <span>مالك</span>
            <span
              className={`absolute -bottom-1 -end-2 w-3.5 h-3.5 rounded-full border-2 border-white ${selectedOption.color} transition-colors duration-200`}
              title={selectedOption.label}
            />
          </div>
          <div>
            <h1 className='text-[#364152] text-xl font-bold'>{getDashboard?.current_branch?.name}</h1>
            <h3 className='text-[#4B5565] text-lg font-normal'>{getDashboard?.current_branch?.location_label}</h3>
          </div>

        </div>

        {/*  */}
        <div className='border border-[#CDD5DF] rounded-3px p-4 flex gap-10'>
          <div className='flex flex-col gap-1'>
            <h1 className='text-[#364152] text-base font-normal'>{t('Employer supervision')}</h1>
            <h3 className='text-[#939393] text-sm font-normal'>فرع وسط المدينة الرئيسي</h3>
          </div>

          <div className="relative inline-block" ref={dropdownRef}>
            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setOpen(!open)}
              className="relative flex items-center justify-between h-14 w-40 px-4 bg-primary text-white rounded-3px cursor-pointer shadow-xs hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${selectedOption.color} transition-colors duration-200`}
                ></span>
  
                <span className="font-medium">{selectedOption.label}</span>
              </div>
  
              <span className="transition-transform duration-200">
                {open ? (
                  <img
                    src="/images/icons/ArrowUp.svg"
                    alt="up"
                    className="w-4 h-4 brightness-0 invert"
                  />
                ) : (
                  <img
                    src="/images/icons/ArrowDown.svg"
                    alt="down"
                    className="w-4 h-4 brightness-0 invert"
                  />
                )}
              </span>
            </motion.button>
  
            {/* Dropdown */}
            <AnimatePresence>
              {open && (
                <motion.ul
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute w-full bg-white border border-gray-200 rounded-3px shadow-lg z-50 overflow-hidden mt-1"
                >
                  {extractOptions.map((item) => (
                    <li
                      key={item.key}
                      onClick={() => handleStatusChange(item)}
                      className="flex items-center gap-2 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors duration-150"
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${item.color}`}
                      ></span>
  
                      <span className="text-[#364152] text-sm">{item.label}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
            

        </div>
        
      </header>
      
    </>
  )
}

export default TitleOfServicesPage