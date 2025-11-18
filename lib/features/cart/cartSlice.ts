import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CartItem = {
  id: number | string;
  title: string;
  price: number;
  image?: string | null;
  quantity: number;
}

type CartState = {
  items: CartItem[];
}

const initialState: CartState = {
  items: []
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<Omit<CartItem, "quantity">>
    ) {
      const existing = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({...action.payload, quantity: 1})
      }
    },
    removeFromCart(state, action: PayloadAction<CartItem["id"]>) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      )
    },
    changeQuantity(
      state,
      action: PayloadAction< { id: CartItem["id"]; quantity: number }>
    ) {
      const item = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
    clearCart(state) {
      state.items = [];
    }
  }
})

export const {
  addToCart,
  removeFromCart,
  changeQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;