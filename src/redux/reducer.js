import {
    LOGIN,
    LOGOUT,
    REGISTER,
    UPDATE_PROFILE,
    ADD_TO_CART,
    REMOVE_FROM_CART,
    CHANGE_PAGE,
    UPDATE_SEARCH_QUERY
} from './actions';

// Reducer
const reducer = (state, action) => {
    switch (action.type) {
        case LOGIN:
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true
            };
        case LOGOUT:
            return {
                ...state,
                user: null,
                isAuthenticated: false,
                currentPage: 'home'
            };
        case REGISTER:
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true
            };
        case UPDATE_PROFILE:
            return {
                ...state,
                user: {
                    ...state.user,
                    ...action.payload
                }
            };
        case ADD_TO_CART:
            return {
                ...state,
                cart: [...state.cart, action.payload]
            };
        case REMOVE_FROM_CART:
            return {
                ...state,
                cart: state.cart.filter(item => item.id !== action.payload)
            };
        case CHANGE_PAGE:
            return {
                ...state,
                currentPage: action.payload
            };
        case UPDATE_SEARCH_QUERY:
            return {
                ...state,
                searchQuery: action.payload
            };
        default:
            return state;
    }
};

export default reducer;