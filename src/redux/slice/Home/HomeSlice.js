import { acceptBooking, changeStatus, ConfirmDelivery, ConfirmPickUp, getActiveDelivery, getActivity, getBookingNew, getBookingOngoing, getCompanyDashboard, getconversationsLatestUnseen, getcounters, getDashboard, getDriverSettings, getParcelHome, getPropertiesAnalysis, getPropertiesTop, getProviderRate, getProviderState, gettopThreeBookings, getUpcoming, getWaitlist, OpenBranch, rejectBooking, setModuleId, updateBookingStatus } from "@/redux/api/Home/HomeApi";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


//Home-Car-Street_module
//************************************************* */
export const setModuleIdThunk = createAsyncThunk('Home/setModuleIdThunk',
  async(module_id  , {rejectWithValue})=>{
    try{
      const response = await setModuleId(module_id )
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to add or update module ");
    }
  }
)

export const getProviderStateThunk = createAsyncThunk('Home/getProviderStateThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getProviderState()
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to fetch provider state");
    }
  }
)

export const getProviderRateThunk = createAsyncThunk('Home/getProviderRateThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getProviderRate()
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to fetch provider ratings");
    }
    }
)

export const getBookingNewThunk = createAsyncThunk('Home/getBookingNewThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getBookingNew()
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to fetch new bookings");
    }
  }
)

export const getBookingOngoingThunk = createAsyncThunk('Home/getBookingOngoingThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getBookingOngoing()
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to fetch ongoing bookings");
    }
  }
)

export const changeStatusThunk = createAsyncThunk('Home/changeStatusThunk',
  async(token , {rejectWithValue})=>{
    try{
      const response = await changeStatus(token)
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to change status");
    }
  }
)
//property_module
//************************************************* */
export const getPropertiesAnalysisThunk = createAsyncThunk('Home/getPropertiesAnalysisThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getPropertiesAnalysis()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to fetch properties analysis");
    }
  }
)

export const getPropertiesTopThunk = createAsyncThunk('Home/getPropertiesTopThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getPropertiesTop()
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to fetch properties top");
    }
  }
)

export const gettopThreeBookingsThunk = createAsyncThunk('Home/gettopThreeBookingsThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await gettopThreeBookings()
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to fetch properties top three bookings");
    }
  }
)

export const getconversationsLatestUnseenThunk = createAsyncThunk('Home/getconversationsLatestUnseenThunk',
  async(_ , {rejectWithValue})=>{
    try{
      const response = await getconversationsLatestUnseen()
      return response.data
    }catch(error){
      return rejectWithValue(error.response?.data || "Failed to fetch latest unseen conversations");
    }
  }
)

//Queue_module
//************************************************* */
export const getcountersThunk = createAsyncThunk('Home/getcountersThunk',
  async(_ , {rejectWithValue}) =>{
    try{
      const response = await getcounters()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const getUpcomingThunk = createAsyncThunk('Home/getUpcomingThunk',
  async(_ , {rejectWithValue}) =>{
    try{
      const response = await getUpcoming()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export const getWaitlistThunk = createAsyncThunk('/Home/getWaitlistThunk',
  async(_ , {rejectWithValue}) =>{
    try{
      const response = await getWaitlist()
      return response
    }catch(error){
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

//delivery_module
//*************************************************

export const getParcelHomeThunk = createAsyncThunk('parcel/getParcelHomeThunk',
  async ({ latitude, longitude }, thunkAPI) => {
    try {
      const data = await getParcelHome({latitude,longitude})
      return data.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
)

export const getDriverSettingsThunk = createAsyncThunk('parcel/getDriverSettingsThunk',
  async (FormData , thunkAPI) => {
    try {
      const data = await getDriverSettings(FormData)
      return data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
) 


export const getActiveDeliveryThunk = createAsyncThunk('parcel/getActiveDeliveryThunk',
  async (id , thunkAPI) => {
    try {
      const response = await getActiveDelivery(id)
      return response
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
) 

export const updateBookingStatusThunk = createAsyncThunk('parcel/updateBookingStatusThunk',
  async ({BookingID , formData} , thunkAPI) => {
    try {
      const response = await updateBookingStatus(BookingID , formData)
      return response
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
) 


export const ConfirmPickUpThunk = createAsyncThunk('parcel/ConfirmPickUpThunk',
  async ({BookingID , formData} , thunkAPI) => {
    try {
      const response = await ConfirmPickUp(BookingID , formData)
      return response
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
) 

export const ConfirmDeliveryThunk = createAsyncThunk('parcel/ConfirmDeliveryThunk',
  async ({BookingID , formData} , thunkAPI) => {
    try {
      const response = await ConfirmDelivery(BookingID , formData)
      return response
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
) 


export const getCompanyDashboardThunk = createAsyncThunk('parcel/getCompanyDashboard',
  async (_ , thunkAPI) => {
    try {
      const response = await getCompanyDashboard()
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
) 


/********************** */
/**salon */

export const getDashboardThunk = createAsyncThunk('home/getDashboard',
  async(_ , thunkAPI)=>{
    try{
      const response = await getDashboard()
      return response.data
    }catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
)

export const getActivityThunk = createAsyncThunk('home/getActivity',
  async(_ , thunkAPI)=>{
    try{
      const response = await getActivity()
      return response.data
    }catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
)

export const OpenBranchThunk = createAsyncThunk('home/OpenBranch',
  async(emergency_closure , thunkAPI)=>{
    try{
      const response = await OpenBranch(emergency_closure)
      return response.data
    }catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
)

export const acceptBookingThunk = createAsyncThunk('home/acceptBooking',
  async(id , thunkAPI)=>{
    try{
      const response = await acceptBooking(id)
      return response.data
    }catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
)

export const rejectBookingThunk = createAsyncThunk('home/rejectBooking',
  async(id , thunkAPI)=>{
    try{
      const response = await rejectBooking(id)
      return response.data
    }catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data)
    }
  }
)

const initialState = {
  loading:false,
  error:null,
  moduleId:'',
  providerState:null,
  providerRate:[],
  newBookings:[],
  ongoingBookings:[],

  analysisProperties:null,
  topProperties:[],
  topThreeBookings:[],
  conversationsLatestUnseen:[],
  getcounters:null,
  getUpcoming:[],
  getWaitlist:[],
  getParcelHome:null,
  getActiveDelivery:null,
  getCompanyDashboard:null,

  getDashboard:null,
  getActivity:null,




  







}

const homeSlice = createSlice({
  name:'Home' , 
  initialState ,
  reducers:{

  },
  extraReducers:(builder)=>{
    builder
      //setModuleIdThunk
      .addCase(setModuleIdThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(setModuleIdThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.moduleId = action.payload; 
        state.error = null;
      })
      .addCase(setModuleIdThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getProviderStateThunk
      .addCase(getProviderStateThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getProviderStateThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.providerState = action.payload; 
        state.error = null;
      })
      .addCase(getProviderStateThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getProviderRateThunk
      .addCase(getProviderRateThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getProviderRateThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.providerRate = action.payload; 
        state.error = null;
      })
      .addCase(getProviderRateThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getBookingNewThunk
      .addCase(getBookingNewThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getBookingNewThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.newBookings = action.payload; 
        state.error = null;
      })
      .addCase(getBookingNewThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getBookingOngoingThunk
      .addCase(getBookingOngoingThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getBookingOngoingThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.ongoingBookings = action.payload; 
        state.error = null;
      })
      .addCase(getBookingOngoingThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //changeStatusThunk
      .addCase(changeStatusThunk.pending , (state)=>{
        state.loading =true;
        state.error = null;
      })
      .addCase(changeStatusThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.error = null;
      })
      .addCase(changeStatusThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //-------------------------------------------------------------------------------------
      //getPropertiesAnalysisThunk
      .addCase(getPropertiesAnalysisThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getPropertiesAnalysisThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.analysisProperties = action.payload; 
        state.error = null;
      })
      .addCase(getPropertiesAnalysisThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getPropertiesTopThunk
      .addCase(getPropertiesTopThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getPropertiesTopThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.topProperties = action.payload; 
        state.error = null;
      })
      .addCase(getPropertiesTopThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //gettopThreeBookingsThunk
      .addCase(gettopThreeBookingsThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(gettopThreeBookingsThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.topThreeBookings = action.payload; 
        state.error = null;
      })
      .addCase(gettopThreeBookingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getconversationsLatestUnseenThunk
      .addCase(getconversationsLatestUnseenThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getconversationsLatestUnseenThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.conversationsLatestUnseen = action.payload; 
        state.error = null;
      })
      .addCase(getconversationsLatestUnseenThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getcountersThunk
      .addCase(getcountersThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getcountersThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.getcounters = action.payload; 
        state.error = null;
      })
      .addCase(getcountersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getUpcomingThunk
      .addCase(getUpcomingThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getUpcomingThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.getUpcoming = action.payload; 
        state.error = null;
      })
      .addCase(getUpcomingThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })
      //getWaitlistThunk
      .addCase(getWaitlistThunk.pending , (state)=>{
        state.loading =true,
        state.error = null
      })
      .addCase(getWaitlistThunk.fulfilled , (state , action)=>{
        state.loading = false;
        state.getWaitlist = action.payload; 
        state.error = null;
      })
      .addCase(getWaitlistThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      })

      //getParcelHomeThunk
      .addCase(getParcelHomeThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getParcelHomeThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getParcelHome = action.payload;
        state.error = null;
      })
      .addCase(getParcelHomeThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getDriverSettingsThunk
      .addCase(getDriverSettingsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDriverSettingsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(getDriverSettingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getActiveDeliveryThunk
      .addCase(getActiveDeliveryThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getActiveDeliveryThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getActiveDelivery = action.payload;
        state.error = null;
      })
      .addCase(getActiveDeliveryThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })  
      //updateBookingStatusThunk
      .addCase(updateBookingStatusThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBookingStatusThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(updateBookingStatusThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //ConfirmPickUpThunk
      .addCase(ConfirmPickUpThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ConfirmPickUpThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(ConfirmPickUpThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })    
      //ConfirmDeliveryThunk
      .addCase(ConfirmDeliveryThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ConfirmDeliveryThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(ConfirmDeliveryThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })    
      //getCompanyDashboardThunk
      .addCase(getCompanyDashboardThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCompanyDashboardThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getCompanyDashboard = action.payload;
        state.error = null;
      })
      .addCase(getCompanyDashboardThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getDashboardThunk
      .addCase(getDashboardThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDashboardThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getDashboard = action.payload;
        state.error = null;
      })
      .addCase(getDashboardThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //getActivityThunk
      .addCase(getActivityThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getActivityThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.getActivity = action.payload;
        state.error = null;
      })
      .addCase(getActivityThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //OpenBranchThunk
      .addCase(OpenBranchThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(OpenBranchThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(OpenBranchThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //acceptBookingThunk
      .addCase(acceptBookingThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(acceptBookingThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(acceptBookingThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //rejectBookingThunk
      .addCase(rejectBookingThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(rejectBookingThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(rejectBookingThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

  }
})
export const {} = homeSlice.actions;

export default homeSlice.reducer;