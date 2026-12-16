'use client'
import { Dialog } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'
import Content from './Content'
import { useDispatch, useSelector } from 'react-redux'
import { addServicesThunk, getbranchesThunk, getcatalogThunk, getSericesSalonThunk, getteamThunk } from '@/redux/slice/Services/ServicesSlice'

function AddPage({open , setOpen}) {
  const {t} = useTranslation()

  //api
  const [search, setSearch] = useState('')
  const [teamSearch, setTeamSearch] = useState('')
  const dispatch = useDispatch()
  const {getcatalog , getteam , getbranches} = useSelector((state)=>state.services)
  useEffect(()=>{
    const timer = setTimeout(() => {
      dispatch(getcatalogThunk({ search }))
    }, 300)
    return () => clearTimeout(timer)
    
  },[dispatch, search])

  useEffect(()=>{
    const timer = setTimeout(() => {
      dispatch(getteamThunk({ search: teamSearch }))
    }, 300)
    return () => clearTimeout(timer)
  },[dispatch, teamSearch])

  useEffect(()=>{
    dispatch(getbranchesThunk())
  },[dispatch])

  const initialFormData = {
    salon_id: 1,
    name_ar: '',
    name_en: '',
    description_ar: '',
    description_en: '',
    price: '',
    duration_minutes: '',
    sale_price: '',
    category_id: '',
    branch_id: '',
    is_home_service: 1,
    for_men: 1,
    for_women: 1,
    for_kids: 0,
    stylist_ids: [],
    catalog_id: '',
    image: null,
  };

  const [formData, setFormData] = useState(initialFormData);
  
  const handleSave = async () => {
    try {
      let payload = formData;
      if (formData.image instanceof File) {
        const fd = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
          if (value === null || value === undefined || value === '') return;
          if (Array.isArray(value)) {
            value.forEach((item) => fd.append(`${key}[]`, item));
          } else {
            fd.append(key, value);
          }
        });
        payload = fd;
      }

      await dispatch(addServicesThunk({ formData: payload })).unwrap();

      await dispatch(getSericesSalonThunk());
      setFormData(initialFormData);
      setOpen(false);
    } catch (error) {
      console.log("Error adding service:", error);
    }
  };


  return (
    <MotionConfig reducedMotion="user">
      <Dialog
        open={open}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        PaperProps={{ className: "rerquest-dialog" }}
      >
        {/* Close Button */}
        <section className="px-6 mt-6 flex justify-end">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06, backgroundColor: '#F8FAFC' }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            onClick={() => { setOpen(false) }}
            className="border border-[#CDD5DF] hover:border-[#9AA4B2] w-12 h-12 rounded-[100px] flex justify-center items-center cursor-pointer transition-colors duration-200"
          >
            <img src="/images/icons/xx.svg" alt="" className="w-6 h-6 transition-transform duration-200" />
          </motion.button>
        </section>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className='px-6'
        >
          <h1 className='text-[#364152] text-xl font-medium'>{t('Adding a new service')}</h1>
          <h3 className='text-[#939393] text-base font-normal'>
            {t('Choose a service approved from the unified Zetem services directory.')}
          </h3>
        </motion.header>

        <div className="border border-[#E3E8EF] my-4" />
        <div className='px-6 '>
          <Content
            getcatalog={getcatalog}
            search={search}
            setSearch={setSearch}
            getteam={getteam}
            teamSearch={teamSearch}
            setTeamSearch={setTeamSearch}
            getbranches={getbranches}
            formData={formData}
            setFormData={setFormData}
          />
        </div>

        <div className="border border-[#E3E8EF] my-4" />

        <section className='flex gap-3 w-full px-6 mb-4'>
          <motion.button
            type="button"
            whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            onClick={handleSave}
            className='bg-primary text-white font-medium h-14 w-full cursor-pointer rounded-3px shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center'
          >
            {t('In addition to branch services')}
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.015, backgroundColor: '#F9FAFB' }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            onClick={()=>setOpen(false)}
            className='border border-[#7F7F7F66] hover:border-[#7F7F7F] text-[#7F7F7F66] hover:text-[#364152] font-medium h-14 w-full cursor-pointer rounded-3px transition-all duration-200 flex items-center justify-center'
          >
            {t('cancel')}
          </motion.button>
        </section>
      </Dialog>
    </MotionConfig>
  )
}

export default AddPage
