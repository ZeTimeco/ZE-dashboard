"use client"
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useEffect, useState } from 'react'
import TitleOfRequestPage from './TitleOfRequest/page'
import Filter from './Filter'
import Cards from './Cards'
import Pagination from './pagination'
import { useDispatch, useSelector } from 'react-redux'
import { getBookingListThunk } from '@/redux/slice/Requests/RequestsSlice'

function Beauty_salonsPage() {
  const dispatch = useDispatch()

  const { getBookingList, loading } = useSelector((state) => state.requests)

  const [filters, setFilters] = useState({
    service_place: '',
    status: '',
    page: 1,
  })

  useEffect(() => {
    dispatch(getBookingListThunk(filters))
  }, [dispatch, filters])

  const bookings = getBookingList?.data?.bookings || []
  const counts = getBookingList?.data?.counts || {}
  const currentPage = getBookingList?.data?.current_page || filters.page || 1
  const totalPages = getBookingList?.data?.last_page || 1

  const handlePageChange = (page) => {
    setFilters((prev) => ({ ...prev, page }))
  }

  return (
    <MainLayout>
      <div className='flex flex-col gap-6'>
        <TitleOfRequestPage />
        <Filter filters={filters} setFilters={setFilters} counts={counts} />
        <Cards bookings={bookings} loading={loading} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </MainLayout>
  )
}

export default Beauty_salonsPage
