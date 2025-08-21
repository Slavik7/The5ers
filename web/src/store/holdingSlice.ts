import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { HoldingStockDTO } from '@the5ers/shared-types';
import { portfolioApi } from '../api/portfolio';

type HoldingsState = {
  holdings: HoldingStockDTO[] | null;
  loading: boolean;
  error: string | null;
};

const initialState: HoldingsState = {
  holdings: null,
  loading: false,
  error: null,
};

export const fetchHoldings = createAsyncThunk(
  'holdings/fetchHoldings',
  async () => {
    const response = await portfolioApi.mine();
    return response;
  }
);

export const addHolding = createAsyncThunk(
  'holdings/addHolding',
  async (holding: HoldingStockDTO) => {
    await portfolioApi.addHolding(holding);
    return holding;
  }
);

export const removeHolding = createAsyncThunk(
  'holdings/removeHolding',
  async (symbol: string) => {
    await portfolioApi.removeHolding(symbol);
    return symbol;
  }
);

const slice = createSlice({
  name: 'holdings',
  initialState,
  reducers: {
    clearHoldings(state) {
      state.holdings = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHoldings.fulfilled, (state, action) => {
        const holdings = action.payload.holdings || [];
        state.holdings = holdings;
        state.loading = false;
      })
      .addCase(fetchHoldings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchHoldings.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to fetch holdings';
        state.loading = false;
      })
      .addCase(addHolding.fulfilled, (state, action) => {
        state.holdings = state.holdings
          ? [...state.holdings, action.payload]
          : [action.payload];
        state.loading = false;
      })
      .addCase(addHolding.pending, (state) => {
        state.loading = true;
      })
      .addCase(addHolding.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to add holding';
        state.loading = false;
      })
      .addCase(removeHolding.fulfilled, (state, action) => {
        state.holdings = state.holdings
          ? state.holdings.filter(
              (holding) => holding.symbol !== action.payload
            )
          : [];
        state.loading = false;
      })
      .addCase(removeHolding.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeHolding.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to remove holding';
        state.loading = false;
      });
  },
});

export const { clearHoldings } = slice.actions;

export default slice.reducer;
