import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 🔹 Fetch all users
export const fetchUsers = createAsyncThunk("app/fetchUsers", async () => {
  const res = await fetch("http://localhost:3000/users");
  if (!res.ok) throw new Error("Failed to fetch users");
  return await res.json();
});

// 🔹 Register new user (save to db.json)
export const registerUser = createAsyncThunk(
  "app/registerUser",
  async (newUser) => {
    const bmi = +(newUser.weight / ((newUser.height / 100) ** 2)).toFixed(1);
    const userWithBmi = { ...newUser, bmi };
    const res = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userWithBmi),
    });
    if (!res.ok) throw new Error("Failed to register user");
    return await res.json();
  }
);

// 🔹 Login user
export const loginUser = createAsyncThunk(
  "app/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    const res = await fetch(
      `http://localhost:3000/users?email=${email}&password=${password}`
    );
    if (!res.ok) return rejectWithValue("Server error while login");

    const data = await res.json();
    if (data.length === 0) return rejectWithValue("Invalid email or password");

    return data[0];
  }
);

// 🔹 Fetch products
export const fetchProducts = createAsyncThunk("app/fetchProducts", async () => {
  const res = await fetch("http://localhost:3000/products");
  if (!res.ok) throw new Error("Failed to fetch products");
  return await res.json();
});

// 🔹 Fetch diet plans
export const fetchDietPlans = createAsyncThunk("app/fetchDietPlans", async () => {
  const res = await fetch("http://localhost:3000/dietPlans");
  if (!res.ok) throw new Error("Failed to fetch diet plans");
  return await res.json();
});

// 🔹 Update profile (image, selected plan, etc.)
export const updateProfile = createAsyncThunk(
  "app/updateProfile",
  async ({ userId, updates }) => {
    const res = await fetch(`http://localhost:3000/users/${userId}`, {
      method: "PATCH", // ✅ direct update only changed fields
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error("Failed to update profile");
    return await res.json();
  }
);

const initialState = {
  user: null,
  isAuthenticated: false,
  currentPage: "home",
  searchQuery: "",
  products: [],
  cart: [],
  testimonials: [],
  users: [],
  dietPlans: [],
  loading: false,
  error: null,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.currentPage = "home";
      state.cart = [];
    },


    addToCart: (state, action) => {
      const existing = state.cart.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },

    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },

    updateCartQuantity: (state, action) => {
      const { id, amount } = action.payload;
      const item = state.cart.find((i) => i.id === id);
      if (item) {
        item.quantity = Math.max(1, item.quantity + amount); // prevent 0
      }
    },

    clearCart: (state) => {
      state.cart = [];
    },

    changePage: (state, action) => {
      state.currentPage = action.payload;
    },

    updateSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    updateUserImage: (state, action) => {
      if (state.user) state.user.image = action.payload;
    },


    selectDietPlan: (state, action) => {
      if (state.user) state.user.selectedPlan = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Register
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      })

      // Login
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Products
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products = action.payload;
      })

      // Diet plans
      .addCase(fetchDietPlans.fulfilled, (state, action) => {
        state.dietPlans = action.payload;
      })

      // Profile
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const {
  logout,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
  changePage,
  updateSearchQuery,
  updateUserImage,
  selectDietPlan,
} = appSlice.actions;

export default appSlice.reducer;
