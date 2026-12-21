"use client"
import React, { useEffect, useState } from 'react'
import Home_Car_Street_Module from './Home_Car_Street_Module/Services/page';
import Property_Module from './Property_Module/Services/page';
import MainLayout from '@/app/Components/MainLayout/MainLayout';
import { useTranslation } from 'react-i18next';
import Queue_Module from './Queue_Module/Services/page';
import { useRouter } from 'next/navigation';
import Delivery_ModulePage from './Delivery_Module/page';
import Beauty_salonsPage from './Beauty_salons/page';


function HomePage() {
  const {t} = useTranslation();
    const router = useRouter()
    const [current_module_key, setCurrentModuleKey] = useState(null)
    useEffect(() => {
      const fetchUserData = () => {
        const userData = JSON.parse(localStorage.getItem('user'))
        setCurrentModuleKey(userData?.current_module_key ?? null)
      }

      fetchUserData()
      window.addEventListener('user_updated', fetchUserData)
      window.addEventListener('storage', fetchUserData)
      
      return () => {
        window.removeEventListener('user_updated', fetchUserData)
        window.removeEventListener('storage', fetchUserData)
      }
    }, [])

    useEffect(() => {
      if (current_module_key === 'food_delivery') {
        router.replace('/Pages/requests/FoodDelivery_Module')
      }
    }, [current_module_key, router])


    let content ;

    if (current_module_key === 'home_services' || current_module_key === 'car_services' || current_module_key === 'street_assistant') {
      content = <Home_Car_Street_Module key={current_module_key} />
    } else if (current_module_key === 'property_rental') {
      content = <Property_Module />
    }else if (current_module_key === 'queue'){
      content = <Queue_Module />
    } else if (current_module_key === 'delivery') {
      content = <Delivery_ModulePage />
    }else if (current_module_key === 'beauty_salons') {
      content = <Beauty_salonsPage />
    }
    else {
      content =(
        <MainLayout>
          <div className='flex justify-center items-center text-red-500 text-2xl'>
            {t('No data for')}  ({t(current_module_key)})
          </div>
        </MainLayout>
      ) 
    }
  return (
    <>
    {content}
    </>
  )
}

export default HomePage