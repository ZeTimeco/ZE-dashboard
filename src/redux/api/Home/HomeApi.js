import API from "../../../../config/api"

//Home-Car-Street_module
//************************************************* */
export const setModuleId = async(module_id)=>{
  const response = await API.post('/provider/assign_module' , {module_id} )
  return response.data
} 

export const getProviderState = async()=>{
  const response = await API.get('/provider/stats')
  return response.data
}

export const getProviderRate = async()=>{
  const response = await API.get('/provider/ratings')
  return response.data
}

export const getBookingNew = async()=>{
  const response = await API.get('/provider/bookings/new')
  return response.data
}

export const getBookingOngoing = async()=>{
  const response = await API.get('/provider/bookings/ongoing')
  return response.data
}

export const changeStatus = async(token)=>{
  const response = await API.post('/provider/changeStatus', { token });
  return response.data;
}

//property_module
//************************************************* */

export const getPropertiesAnalysis = async()=>{
  const response = await API.get('/properties/analysis')
  return response.data
}

export const getPropertiesTop = async()=>{
  const response = await API.get('/properties/top')
  return response.data
}

export const gettopThreeBookings = async()=>{
  const response = await API.get('/provider/topThreeBookings')
  return response.data
}

export const getconversationsLatestUnseen = async()=>{
  const response = await API.get('/provider/conversations/latest-unseen')
  return response.data
}


//Queue_module
//************************************************* */
export const getcounters = async()=>{
  const response = await API.get('/provider/dashboard/counters')
  return response.data
}

export const getUpcoming = async()=>{
  const response = await API.get('/provider/dashboard/upcoming-preview')
  return response.data
}

export const getWaitlist = async()=>{
  const response = await API.get('/provider/dashboard/waitlist-preview')
  return  response.data
}

//delivery_module
//************************************************* */

export const getParcelHome = async ({ latitude, longitude }) => {
  const response = await API.get('/provider/parcel/home', {
    params: {
      latitude,
      longitude,
    },
  })
  return response.data
}

export const getDriverSettings = async (formData) => {
  const response = await API.post('/provider/parcel/driver-settings', formData);
  return response.data;
};

export const getActiveDelivery = async(id) =>{
  const response = await API.get(`/provider/parcel/bookings/${id}/activeDelivery`)
  return response.data
}


export const updateBookingStatus = async(BookingID , formData) =>{
  const response = await API.post(`/parcel/bookings/${BookingID}/status` , formData)
  return response.data
}


export const ConfirmPickUp = async(BookingID , formData) =>{
  const response = await API.post(`/provider/parcel/bookings/${BookingID}/confirm_Pickup` , formData)
  return response.data
}

export const ConfirmDelivery = async(BookingID , formData) =>{
  const response = await API.post(`/provider/parcel/bookings/${BookingID}/confirm-delivery` , formData)
  return response.data
}

export const getCompanyDashboard = async () => {
  const response = await API.get('/provider/parcel/Company/dashboard')
  return response.data
}


/************************************* */
/**salon */
export const getDashboard = async()=>{
  const response = await API.get('/provider/beauty-salons/dashboard')
  return response.data
}

export const getActivity = async()=>{
  const response = await API.get('/provider/beauty-salons/activity')
  return response.data
}

export const OpenBranch = async(emergency_closure) =>{
  const payload = typeof emergency_closure === 'boolean' ? { emergency_closure } : emergency_closure
  const response = await API.post(`/provider/beauty-salons/settings` , payload)
  return response.data
}

export const acceptBooking = async(id) =>{
  const response = await API.post(`/provider/beauty-salons/bookings/${id}/accept`)
  return response.data
}

export const rejectBooking = async(id) =>{
  const response = await API.post(`/provider/beauty-salons/bookings/${id}/reject`)
  return response.data
}