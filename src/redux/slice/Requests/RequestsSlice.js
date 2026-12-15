import { AcceptOrder, assignDriver, assignHandyman, changeBookingAction, changeStatus, confirmReservation, getAllBookingProperty, getAvailableHandymen, getBookingByID, getBookingByIdProperty, getBookingDetails, getBookingList, getBookings, getDrivers, getDrowpdownFilters, getHalls, getOrderById, getOrders, getPropertiesForFilter, getPropertyBookingById, getRejectionReasons, getReservations, getReservationsById, getRestaurantStatus, getViews, notifyUser, ReadyOrder, RejectOrder, rejectReservation, UpdateBooking } from "@/redux/api/Requests/RequestsApi";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


//Home-Car-Street_module
//************************************************* */

export const getBookingsThunk = createAsyncThunk('Requests/getBookingsThunk',
  async(filters = {} , {rejectWithValue})=>{
    try{
      const response =await getBookings(filters)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get bookings data");
    }
  }
)

export const getDrowpdownFiltersThunk = createAsyncThunk('Requests/getDrowpdownFiltersThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getDrowpdownFilters()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get drowpdown filters data");
    }
  }
)

export const getBookingByIDThunk = createAsyncThunk('Requests/getBookingByIDThunk' ,
  async(id,{rejectWithValue})=>{
    try{
      const response= await getBookingByID(id)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get data of booking by ID ");
    }
  }
)

export const getAvailableHandymenThunk = createAsyncThunk('Requests/getAvailableHandymenThunk' ,
  async(formData,{rejectWithValue})=>{
    try{
      const response= await getAvailableHandymen(formData)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get data of available handymen");
    }
  } 
)

export const assignHandymanThunk = createAsyncThunk('Requests/assignHandymanThunk' ,
  async(formData,{rejectWithValue})=>{
    try{
      const response= await assignHandyman(formData)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to assign handyman");
    } 
  }
)

export const UpdateBookingThunk = createAsyncThunk('Requests/UpdateBookingThunk' ,
  async({id, formData},{rejectWithValue})=>{
    try{
      const response= await UpdateBooking(id, formData)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to update booking");
    } 
  }
)

export const getRejectionReasonsThunk = createAsyncThunk('Requests/getRejectionReasonsThunk' ,
  async(_,{rejectWithValue})=>{
    try{
      const response= await getRejectionReasons()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get data of rejection reasons");
    }
  }
)

//property_module
//************************************************* */
export const getAllBookingPropertyThunk = createAsyncThunk('Requests/getAllBookingPropertyThunk',
  async(filters = {} , {rejectWithValue})=>{
    try{
      const response = await getAllBookingProperty(filters)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get data of bookings");

    }
  }
)

export const getBookingByIdPropertyThunk = createAsyncThunk('Requests/getBookingByIdPropertyThunk',
  async(id , {rejectWithValue})=>{
    try{
      const response = await getBookingByIdProperty(id)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get data of booking");
    }
  }
)

export const getPropertiesForFilterThunk = createAsyncThunk('Requests/getPropertiesForFilterThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getPropertiesForFilter()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get properties for filter");

    }
  }
)

export const changeBookingActionThunk = createAsyncThunk('Requests/changeBookingActionThunk',
  async({ booking_id, action } , {rejectWithValue})=>{
    try{
      const response = await changeBookingAction({ booking_id, action })
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to change status");
    }
  }
)

export const getPropertyBookingByIdThunk = createAsyncThunk('Requests/getPropertyBookingThunk',
  async(id, {rejectWithValue})=>{
    try{
      const response = await getPropertyBookingById(id)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to get property booking ");
    }
  }
)

//Queue_module
/************************************************************ */

export const getReservationsThunk = createAsyncThunk('request/getReservationsThunk',
  async(params , {rejectWithValue})=>{
    try{
      const response = await getReservations(params)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const notifyUserThunk = createAsyncThunk('request/notifyUserThunk',
  async(formData , {rejectWithValue})=>{
    try{
      const response = await notifyUser(formData)
      return response 
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const getHallsThunk = createAsyncThunk('request/getHallsThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getHalls()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const getViewsThunk = createAsyncThunk('request/getViewsThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getViews()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const getReservationsByIdThunk = createAsyncThunk('requests/getReservationsByIdThunk',
  async(id , {rejectWithValue})=>{
    try{
      const response = await getReservationsById(id)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const confirmReservationThunk = createAsyncThunk('requests/confirmReservationThunk',
  async(id , {rejectWithValue})=>{
    try{
      const response = await confirmReservation(id)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const rejectReservationThunk = createAsyncThunk('requests/rejectReservationThunk',
  async(id , {rejectWithValue})=>{
    try{
      const response = await rejectReservation(id)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)


//Food delivery_module
/************************************************************ */
export const getOrdersThunk = createAsyncThunk(
  "requests/getOrders",
  async (params = 1, { rejectWithValue }) => {
    try {
      return await getOrders(params);
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getRestaurantStatusThunk = createAsyncThunk('request/getRestaurantStatus',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getRestaurantStatus()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const getOrderByIdThunk = createAsyncThunk('requests/getOrderById' , 
  async(id , {rejectWithValue})=>{
    try{
      const response = await getOrderById(id)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const getDriversThunk = createAsyncThunk('request/getDrivers',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getDrivers()
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const assignDriverThunk = createAsyncThunk('requests/assignDriver' , 
  async({orderId , driver_id} , {rejectWithValue})=>{
    try{
      const response = await assignDriver({orderId , driver_id})
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const changeStatusThunk = createAsyncThunk('requests/changeStatus' , 
  async({status} , {rejectWithValue})=>{
    try{
      const response = await changeStatus({status})
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const RejectOrderThunk = createAsyncThunk('requests/RejectOrder' , 
  async(orderId , {rejectWithValue})=>{
    try{
      const response = await RejectOrder(orderId)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const AcceptOrderThunk = createAsyncThunk('requests/AcceptOrder' , 
  async(orderId , {rejectWithValue})=>{
    try{
      const response = await AcceptOrder(orderId)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const ReadyOrderThunk = createAsyncThunk('requests/ReadyOrder' , 
  async(orderId , {rejectWithValue})=>{
    try{
      const response = await ReadyOrder(orderId)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)


//salon
//************************************************* */


export const getBookingListThunk = createAsyncThunk(
  'request/getBookingList',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await getBookingList(filters);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);

export const getBookingDetailsThunk = createAsyncThunk('reques/getBookingDetails',
  async(bookingID , {rejectWithValue})=>{
    try{
      const response = await getBookingDetails(bookingID)
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)


const initialState = {
  loading: false,
  error: null,
  bookings:[],
  pagination: null,
  filterData:[],
  bookingDetails:null,
  availableHandymen: [],
  assignHandymanResponse: null,
  bookingDetails:null,
  RejectionReasons: [],


  getBooking:[],
  getBookingPagination: null,
  getBookingDetails:null,
  getPropertiesFilter:[],
  getPropertyBooking:null,

  getReservations:null,
  getHalls:[],
  getViews:[],
  getReservationsById:null,

  getOrders:[],
  getRestaurantStatus:null,
  getOrderById:null,
  getDrivers:[],

  getBookingList:[],
  getBookingDetails:null,


}

const RequestsSlice = createSlice({
  name:'Requests',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder 
      //getBookingsThunk
      .addCase(getBookingsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBookingsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
        state.pagination = action.payload?.pagination || null;
      })
      .addCase(getBookingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //getDrowpdownFiltersThunk
      .addCase(getDrowpdownFiltersThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDrowpdownFiltersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.filterData = action.payload;
      })
      .addCase(getDrowpdownFiltersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getBookingByIDThunk
      .addCase(getBookingByIDThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getBookingByIDThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.bookingDetails = action.payload.booking;
      })
      .addCase(getBookingByIDThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getAvailableHandymenThunk
      .addCase(getAvailableHandymenThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAvailableHandymenThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.availableHandymen = action.payload.handymen || [];
      })
      .addCase(getAvailableHandymenThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //assignHandymanThunk
      .addCase(assignHandymanThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(assignHandymanThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.assignHandymanResponse = action.payload;
      })
      .addCase(assignHandymanThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //UpdateBookingThunk
      .addCase(UpdateBookingThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(UpdateBookingThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.bookingDetails = action.payload;
      })
      .addCase(UpdateBookingThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getRejectionReasonsThunk
      .addCase(getRejectionReasonsThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getRejectionReasonsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.RejectionReasons = action.payload.data;
      })
      .addCase(getRejectionReasonsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })


      //getAllBookingPropertyThunk
      .addCase(getAllBookingPropertyThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllBookingPropertyThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getBooking = action.payload;
        state.getBookingPagination = action.payload?.meta || null;
      })
      .addCase(getAllBookingPropertyThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getBookingByIdPropertyThunk
      .addCase(getBookingByIdPropertyThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getBookingByIdPropertyThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getBookingDetails = action.payload;
      })
      .addCase(getBookingByIdPropertyThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //getPropertiesForFilterThunk
      .addCase(getPropertiesForFilterThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPropertiesForFilterThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getPropertiesFilter = action.payload;
      })
      .addCase(getPropertiesForFilterThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //changeBookingActionThunk
      .addCase(changeBookingActionThunk.pending , (state)=>{
        state.loading =true;
        state.error = null;
      })
      .addCase(changeBookingActionThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.error = null;
      })
      .addCase(changeBookingActionThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getPropertyBookingByIdThunk
      .addCase(getPropertyBookingByIdThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPropertyBookingByIdThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getPropertyBooking = action.payload;
      })
      .addCase(getPropertyBookingByIdThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //getReservationsThunk
      .addCase(getReservationsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getReservationsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getReservations = action.payload;
      })
      .addCase(getReservationsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //notifyUserThunk
      .addCase(notifyUserThunk.pending , (state)=>{
        state.loading =true;
        state.error = null;
      })
      .addCase(notifyUserThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.error = null;
      })
      .addCase(notifyUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getHallsThunk
      .addCase(getHallsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHallsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getHalls = action.payload;
      })
      .addCase(getHallsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getViewsThunk
      .addCase(getViewsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getViewsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getViews = action.payload;
      })
      .addCase(getViewsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getReservationsByIdThunk
      .addCase(getReservationsByIdThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getReservationsByIdThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getReservationsById = action.payload;
      })
      .addCase(getReservationsByIdThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //confirmReservationThunk
      .addCase(confirmReservationThunk.pending , (state)=>{
        state.loading =true;
        state.error = null;
      })
      .addCase(confirmReservationThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.error = null;
      })
      .addCase(confirmReservationThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //rejectReservationThunk
      .addCase(rejectReservationThunk.pending , (state)=>{
        state.loading =true;
        state.error = null;
      })
      .addCase(rejectReservationThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.error = null;
      })
      .addCase(rejectReservationThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getOrdersThunk
      .addCase(getOrdersThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrdersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getOrders = action.payload;
      })
      .addCase(getOrdersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getRestaurantStatusThunk
      .addCase(getRestaurantStatusThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRestaurantStatusThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getRestaurantStatus = action.payload;
      })
      .addCase(getRestaurantStatusThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getOrderByIdThunk
      .addCase(getOrderByIdThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrderByIdThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getOrderById = action.payload;
      })
      .addCase(getOrderByIdThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getDriversThunk
      .addCase(getDriversThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDriversThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getDrivers = action.payload;
      })
      .addCase(getDriversThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //assignDriverThunk
      .addCase(assignDriverThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(assignDriverThunk.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(assignDriverThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //changeStatusThunk
      .addCase(changeStatusThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changeStatusThunk.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(changeStatusThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //RejectOrderThunk
      .addCase(RejectOrderThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(RejectOrderThunk.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(RejectOrderThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //AcceptOrderThunk
      .addCase(AcceptOrderThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(AcceptOrderThunk.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(AcceptOrderThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //ReadyOrderThunk
      .addCase(ReadyOrderThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ReadyOrderThunk.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(ReadyOrderThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //getBookingListThunk
      .addCase(getBookingListThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBookingListThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getBookingList = action.payload;
      })
      .addCase(getBookingListThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getBookingDetailsThunk
      .addCase(getBookingDetailsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBookingDetailsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getBookingDetails = action.payload;
      })
      .addCase(getBookingDetailsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  }
})

export default RequestsSlice.reducer;