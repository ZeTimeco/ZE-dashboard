import API from "../../../../config/api"

export const getwaitlistAnalysis = async()=>{
  const response = await API.get('/provider/waitlist/analysis')
  return response.data
}

export const getWaitingList = async(params = {})=>{
  const response = await API.get('/provider/waitlist/get', { params })
  return response.data
}

export const addWaitlist = async(formData)=>{
  const response = await API.post('/provider/waitlist/add',formData)
  return response.data
}

export const scanWaitlist = async(formData)=>{
  const response = await API.post('/provider/waitlist/scan',formData)
  return response.data
}

export const seatedWaitlist = async(formData)=>{
  const response = await API.post('/provider/waitlist/seated',formData)
  return response.data
}

export const arrivedWaitlist = async(formData)=>{
  const response = await API.post('/provider/waitlist/arrived',formData)
  return response.data
}

export const getScanWaitlist = async(formData)=>{
  const response = await API.get('/provider/waitlist/get-scanned',{
    params: {
        qr_token: formData.qr_token,
      },
  })
  return response.data
}


export const delayWaitlist = async(formData)=>{
  const response = await API.post('/provider/waitlist/delay',formData)
  return response.data
}

/***************************** */
/** salon */

export const getWalkQueue = async()=>{
  const response = await API.get('/provider/beauty-salons/walk-in-queue')
  return response.data
}

export const moveDirection = async({id , direction})=>{
  const response = await API.post(`/provider/beauty-salons/walk-in-queue/${id}/move`, { direction })
  return response.data
}

export const getQueuepreview = async()=>{
  const response = await API.get('/provider/beauty-salons/queue-preview')
  return response.data
}

export const customerCall = async({id})=>{
  const response = await API.post(`/provider/beauty-salons/walk-in-queue/${id}/call`)
  return response.data
}

export const startServe = async({id})=>{
  const response = await API.post(`/provider/beauty-salons/walk-in-queue/${id}/serve`)
  return response.data
}

export const addWalkQueue = async(formData)=>{
  const response = await API.post(`/provider/beauty-salons/walk-in-queue` , formData)
  return response.data
}

export const getWalkServices = async()=>{
  const response = await API.get('/provider/beauty-salons/walk-in/services')
  return response.data
}