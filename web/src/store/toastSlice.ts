import { createSlice, nanoid, PayloadAction, isAnyOf } from '@reduxjs/toolkit';
import { addHolding, removeHolding } from './holdingSlice';

type Severity = 'success' | 'info' | 'warning' | 'error';

export type Toast = {
  id: string;
  message: string;
  severity?: Severity;
  duration?: number;
};

const slice = createSlice({
  name: 'toasts',
  initialState: [] as Toast[],
  reducers: {
    enqueueToast: {
      reducer(state: Toast[], action: PayloadAction<Toast>) {
        state.push(action.payload);
      },
      prepare: (p: Omit<Toast, 'id'>): { payload: Toast } => {
        const payload: Toast = {
          id: nanoid(),
          message: p.message,
          severity: p.severity ?? 'success',
          duration: p.duration ?? 3000,
        };
        return { payload };
      },
    },
    removeToast(state, action: PayloadAction<string>) {
      return state.filter((t) => t.id !== action.payload);
    },
  },
  extraReducers: (b) => {
    b.addMatcher(isAnyOf(addHolding.fulfilled), (s, a) => {
      s.push({
        id: nanoid(),
        message: `Added ${a.payload.symbol}`,
        severity: 'success',
        duration: 2500,
      });
    });
    b.addMatcher(isAnyOf(removeHolding.fulfilled), (s, a) => {
      s.push({
        id: nanoid(),
        message: `Removed ${a.payload}`,
        severity: 'success',
        duration: 2500,
      });
    });
    b.addMatcher(
      isAnyOf(addHolding.rejected, removeHolding.rejected),
      (s, a) => {
        s.push({
          id: nanoid(),
          message: a.error.message || 'Operation failed',
          severity: 'error',
          duration: 3500,
        });
      }
    );
  },
});
export const { enqueueToast, removeToast } = slice.actions;
export default slice.reducer;
