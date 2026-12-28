'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion';
import Business_ProfilePage from './Business_Profile/page'
import CRMpage from './CRM/page'
import Reports_and_FinancialPage from './Reports_and_Financial/page'
import Staff_and_ShiftPage from './Staff_and_Shift/page'
import Operating_HoursPage from './Operating_Hours/page'
import Home_Delivery_FeesPage from './Home_Delivery_Fees/page'
import RatingPage from './Rating/page'
import Package_and_OptionsPage from './Package_and_Options/page'

const tabContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const tabItemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
}

const contentVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit:   { opacity: 0, y: -8, transition: { duration: 0.2, ease: 'easeIn' } },
}


function Beauty_salons_ModulePage() {

  const {t} = useTranslation() 
  const searchParams = useSearchParams()

  const [activeTab, setActiveTab] = useState(1);
  const tabsContainerRef = useRef(null);
  const tabRefs = useRef({});

  const scrollToTab = (tabId) => {
    const tabEl = tabRefs.current[tabId];
    if (tabEl) {
      tabEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    scrollToTab(tabId);
  };

  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab) {
      const tabNum = Number(tab);
      setActiveTab(tabNum);
      scrollToTab(tabNum);
    }
  }, [searchParams])

  useEffect(() => {
    scrollToTab(activeTab);
  }, [activeTab]);

  const menuTabBar = [
    {id:1  , name:t('Business Profile and Establishment Branches') },
    {id:2  , name:t('Customer Relationship Management (CRM)')  },
    {id:3  , name:t('Reports and Financial Performance') },
    {id:4  , name:t('Staff and Shift Schedules') },
    {id:5  , name:t('Operating Hours and Duty Rosters') },
    {id:6  , name:t('Reviews') },
    {id:7  , name:t('Home Delivery Fees and Coverage Area')  },
    {id:8  , name:t('The Package and Options')  },
  ]

  const tabPages = {
    1:  <Business_ProfilePage/>,
    2:  <CRMpage/>,
    3:  <Reports_and_FinancialPage/>,
    4:  <Staff_and_ShiftPage/>,
    5:  <Operating_HoursPage/>,
    6:  <RatingPage />,
    7:  <Home_Delivery_FeesPage/>,
    8:  <Package_and_OptionsPage/>

  }
  const activeTabTitle =  menuTabBar.find((tab) => tab.id === activeTab)?.name
  

  return (
    <MainLayout>
      <div className='flex gap-4'>
        <div className='relative w-fit h-14 bg-primary text-white rounded-3px flex items-center p-2.5'>
          <span>مالك</span>
          <span
            className={`absolute -bottom-1 -end-2 w-3.5 h-3.5 rounded-full border-2 border-white bg-amber-400 transition-colors duration-200`}
            title='ddd'
          />
        </div>
        <div className='flex items-center'>
          <h1 className='text-[#364152] text-xl font-bold'>{activeTabTitle}</h1>
        </div>

      </div>

        <div>
          {/* Tab Bar */}
          <motion.div
            ref={tabsContainerRef}
            className='flex gap-4 border-b border-gray-200 overflow-x-auto whitespace-nowrap scrollbar-none scroll-smooth'
            variants={tabContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {menuTabBar?.map((tab) => (
              <motion.button
                key={tab.id}
                ref={(el) => { tabRefs.current[tab.id] = el; }}
                variants={tabItemVariants}
                onClick={() => handleTabClick(tab.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex-shrink-0 cursor-pointer text-sm py-6 px-6 font-normal flex items-center justify-center transition-colors duration-200 ${
                  activeTab === tab.id ? 'text-primary' : 'text-[#364152]'
                }`}
              >
                <div >
                  
                  <p className='flex items-center'>
                    <span className='text-base font-medium'>{tab.name}</span>
                  </p>
                </div>
  
                {/* Animated active underline */}
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="activeTabIndicator"
                    className='absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full'
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>
  
          {/* Tab Content with AnimatePresence */}
          <div className='mt-4'>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {tabPages[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
    </MainLayout>
  )
}

export default Beauty_salons_ModulePage