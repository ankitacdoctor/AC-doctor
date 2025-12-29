import {
  IBooking,
  ICreateBooking,
  IService,
} from '../../utils/entities/interface';
import { BookingStatus } from '../../utils/entities/type';

// Define action types
const SET_BOOKING = 'SET_BOOKING';
const SET_MODE = 'SET_MODE';
const SET_SELECTED_TECHNICIAN = 'SET_SELECTED_TECHNICIAN';
const SET_SELECTED_SLOT = 'SET_SELECTED_SLOT';
const SET_SELECTED_SERVICE = 'SET_SELECTED_SERVICE';
const SET_NEW_BOOKING = 'SET_NEW_BOOKING';
const SET_IS_PUBLISHING_INVOICE = 'SET_IS_PUBLISHING_INVOICE';
const SET_SHOW_COMPONENT = 'SET_SHOW_COMPONENT';

// Define the initial state
const initialState = {
  booking: null as IBooking | null,
  mode: 'view' as 'add' | 'edit' | 'view',
  selectedTechnician: '',
  selectedSlot: 'FIRST_HALF' as 'FIRST_HALF' | 'SECOND_HALF',
  selectedService: null as IService[] | null,
  dirtyBooking: {
    user_id: '',
    serviceDetails: [],
    addressId: '',
    slot: 'FIRST_HALF',
    date: new Date().toISOString().split('T')[0],
    amount: 0,
  } as ICreateBooking,
  isPublishingInvoice: false,
  showComponent: 1 as 0 | 1 | 2,
};

// Define the reducer
const bookingReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SET_BOOKING:
      return { ...state, booking: action.payload };
    case SET_MODE:
      return { ...state, mode: action.payload };
    case SET_SELECTED_TECHNICIAN:
      return { ...state, selectedTechnician: action.payload };
    case SET_SELECTED_SLOT:
      return { ...state, selectedSlot: action.payload };
    case SET_SELECTED_SERVICE:
      return { ...state, selectedService: action.payload };
    case SET_NEW_BOOKING:
      return { ...state, dirtyBooking: action.payload };
    case SET_IS_PUBLISHING_INVOICE:
      return { ...state, isPublishingInvoice: action.payload };
    case SET_SHOW_COMPONENT:
      return { ...state, showComponent: action.payload };
    default:
      return state;
  }
};

// Define action creators
export const setBooking = (booking: IBooking) => ({
  type: SET_BOOKING,
  payload: booking,
});
export const setMode = (mode: 'add' | 'edit' | 'view') => ({
  type: SET_MODE,
  payload: mode,
});
export const setSelectedTechnician = (technician: string) => ({
  type: SET_SELECTED_TECHNICIAN,
  payload: technician,
});
export const setSelectedSlot = (slot: 'FIRST_HALF' | 'SECOND_HALF') => ({
  type: SET_SELECTED_SLOT,
  payload: slot,
});
export const setSelectedService = (services: IService[] | null) => ({
  type: SET_SELECTED_SERVICE,
  payload: services,
});
export const setDirtyBooking = (dirtyBooking: ICreateBooking) => ({
  type: SET_NEW_BOOKING,
  payload: dirtyBooking,
});
export const setIsPublishingInvoice = (isPublishing: boolean) => ({
  type: SET_IS_PUBLISHING_INVOICE,
  payload: isPublishing,
});
export const setShowComponent = (component: 0 | 1 | 2) => ({
  type: SET_SHOW_COMPONENT,
  payload: component,
});

export default bookingReducer;
