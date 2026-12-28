'use client'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

  function Filter() {
    const {t} = useTranslation()
    const router = useRouter()
    const [activeFilter, setActiveFilter] = useState(1)
    const filters = [
      {id:1 , name:'The entire team'},
      {id:2 , name:'morning'},
      {id:3 , name:'My evening'},
      {id:4 , name:'Split shift'},
      {id:5 , name:'Full-time'}
    ]

    return (
      <>
        <main className='grid grid-cols-1 md:grid-cols-2 items-center gap-3'>
          <div className='flex flex-wrap gap-3 my-4'>
            {filters?.map((fil)=>(
              <motion.button
                type="button"
                key={fil.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveFilter(fil.id)}
                className={`border w-fit px-3 py-2 rounded-full cursor-pointer text-sm transition-colors duration-200 ${
                  activeFilter === fil.id
                    ? 'border-primary bg-[#FDF7E8] text-primary font-medium'
                    : 'border-[#CDD5DF] text-[#364152] hover:border-primary/60'
                }`}
              >
                {t(fil.name)}
              </motion.button>
            ))}
          </div>
          <div className='flex justify-end'>
            <motion.button
              type="button"
              whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              onClick={()=>router.push(`/Pages/Activity_Settings/Beauty_salons_Module/Staff_and_Shift/Add`)}
              className='bg-primary text-white w-full md:w-[50%] h-12 rounded-3px cursor-pointer shadow-xs hover:shadow-md transition-all duration-200'
            >
              {t('Adding a new team member')}
            </motion.button>
          </div>
        </main>
        
      </>
    )
}

export default Filter