import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
const localStorageStartKey = "minValue";
const localStorageMaxKey = "maxValue";
function readInitialFromLocalStorage(): {
  startValue: number;
  maxValue: number;
} {
  try {
    const rawStart = localStorage.getItem(localStorageStartKey);
    const rawMax = localStorage.getItem(localStorageMaxKey);
    const startValue = rawStart !== null ? JSON.parse(rawStart) : 0;
    const maxValue = rawMax !== null ? JSON.parse(rawMax) : 5;
    if (
      typeof startValue !== "number" ||
      typeof maxValue !== "number" ||
      !Number.isFinite(startValue) ||
      !Number.isFinite(maxValue) ||
      startValue < 0 ||
      maxValue < 0 ||
      startValue >= maxValue
    ) {
      return { startValue: 0, maxValue: 5 };
    }
    return { startValue, maxValue };
  } catch {
    return { startValue: 0, maxValue: 5 };
  }
}
const fromLS = readInitialFromLocalStorage();
const initialState = {
  startValue: fromLS.startValue,
  maxValue: fromLS.maxValue,
  isSettingMode: true,
  currentValue: fromLS.startValue,
};
const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    setStartValue(state, action: PayloadAction<number>) {
      state.startValue = action.payload;
      state.isSettingMode = true;
    },
    setMaxValue(state, action: PayloadAction<number>) {
      state.maxValue = action.payload;
      state.isSettingMode = true;
    },
    applySettings(state) {
      state.currentValue = state.startValue;
      state.isSettingMode = false;
    },
    increment(state) {
      state.currentValue += 1;
    },
    resetCurrent(state) {
      state.currentValue = state.startValue;
    },
  },
});
export const {
  setStartValue,
  setMaxValue,
  applySettings,
  increment,
  resetCurrent,
} = counterSlice.actions;
export default counterSlice.reducer;