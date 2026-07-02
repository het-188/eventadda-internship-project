import { createContext, useContext, useReducer, useCallback } from 'react';

const BookingContext = createContext(null);

const initialState = {
  selectedEvent: null,
  selectedSeats: [],
  ticketType: null,
  quantity: 1,
  promoCode: '',
  discount: 0,
  step: 1, // 1=seats, 2=review, 3=payment, 4=success
};

function bookingReducer(state, action) {
  switch (action.type) {
    case 'SET_EVENT': return { ...initialState, selectedEvent: action.payload };
    case 'TOGGLE_SEAT': {
      const seat = action.payload;
      const exists = state.selectedSeats.includes(seat);
      return { ...state, selectedSeats: exists ? state.selectedSeats.filter(s => s !== seat) : [...state.selectedSeats, seat] };
    }
    case 'SET_TICKET_TYPE': return { ...state, ticketType: action.payload };
    case 'SET_QUANTITY': return { ...state, quantity: action.payload };
    case 'SET_PROMO': return { ...state, promoCode: action.payload, discount: action.payload === 'SAVE10' ? 10 : 0 };
    case 'SET_STEP': return { ...state, step: action.payload };
    case 'RESET': return initialState;
    default: return state;
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  const setEvent = useCallback((event) => dispatch({ type: 'SET_EVENT', payload: event }), []);
  const toggleSeat = useCallback((seat) => dispatch({ type: 'TOGGLE_SEAT', payload: seat }), []);
  const setTicketType = useCallback((type) => dispatch({ type: 'SET_TICKET_TYPE', payload: type }), []);
  const setQuantity = useCallback((qty) => dispatch({ type: 'SET_QUANTITY', payload: qty }), []);
  const setPromo = useCallback((code) => dispatch({ type: 'SET_PROMO', payload: code }), []);
  const setStep = useCallback((step) => dispatch({ type: 'SET_STEP', payload: step }), []);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);

  return (
    <BookingContext.Provider value={{ ...state, setEvent, toggleSeat, setTicketType, setQuantity, setPromo, setStep, reset }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => useContext(BookingContext);
