import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box,
  Paper,
  Stack,
  Typography,
  CircularProgress,
  Pagination,
  MenuItem,
  Checkbox,
  ListItemText,
  TextField,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import SearchBar from '../../components/stocks/SearchBar';
import StockList from '../../components/stocks/StockList';
import { stocksApi } from '../../api/stocks';
import { useAppSelector } from '../../store/hooks';
import { HoldingStockDTO, StockItem } from '@the5ers/shared-types';
import { MAX_STOCKS_PER_PAGE } from '../../lib/consts';
import ExchangeSelect from '../../components/stocks/ExchangeSelect';

export default function SearchPage() {
  const { holdings } = useAppSelector((state) => state.holdings);

  // search + paging state
  const [q, setQ] = useState(''); // empty = initial list
  const [page, setPage] = useState(1);
  const [exchanges, setExchanges] = useState<string[]>([]);
  // result state
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [items, setItems] = useState<StockItem[]>([]);
  const pages = Math.max(1, Math.ceil(total / MAX_STOCKS_PER_PAGE));

  // debounce the query (so typing doesn’t spam)
  const debouncedQ = useMemo(() => q.trim(), [q]);

  // reset to page 1 when the query changes
  useEffect(() => {
    const t = setTimeout(() => setPage(1), 250);
    return () => clearTimeout(t);
  }, [debouncedQ, exchanges]);

  // fetch initial + subsequent pages
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await stocksApi.list({
          q: debouncedQ || undefined, // undefined means "no search" => initial list
          tradable: true,
          limit: MAX_STOCKS_PER_PAGE,
          offset: (page - 1) * MAX_STOCKS_PER_PAGE,
          exchanges,
        });
        if (cancelled) return;
        setTotal(res.total);
        setItems(
          res.items.map((i) => ({
            symbol: i.symbol,
            name: i.name,
            price: i.price,
            exchange: i.exchange,
          }))
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [debouncedQ, page, exchanges]);

  const holdingMap = useMemo(() => {
    return (holdings || []).reduce((acc, h) => {
      acc[h.symbol] = h;
      return acc;
    }, {} as Record<string, HoldingStockDTO>);
  }, [holdings]);

  const stocks = useMemo(() => {
    return items.map((item) => {
      const holding = holdingMap[item.symbol];
      return { ...item, isOwn: !!holding };
    });
  }, [items, holdingMap]);

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Search Stocks to Add to Portfolio
      </Typography>

      <Grid container spacing={2}>
        {/* Left: same SearchBar component as portfolio page */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <Typography variant="h6" mb={1}>
              Search Stocks
            </Typography>
            <SearchBar
              onSubmit={(text) => setQ(text)}
              placeholder="Type a symbol or name and press Enter"
            />
            <ExchangeSelect exchanges={exchanges} setExchanges={setExchanges} />
          </Paper>
        </Grid>

        {/* Right: StockList shows initial list immediately */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2, minHeight: 280 }}>
            <Typography variant="h6" mb={1}>
              Stock List
            </Typography>
            <Stack>
              {loading ? (
                <Box display="flex" justifyContent="center" py={4}>
                  <CircularProgress />
                </Box>
              ) : (
                <>
                  <StockList
                    items={stocks}
                    emptyText={debouncedQ ? 'No matches.' : 'No items.'}
                  />
                  <Box display="flex" justifyContent="center" mt={1}>
                    <Pagination
                      count={pages}
                      page={page}
                      onChange={(_, p) => setPage(p)}
                      color="primary"
                      size="small"
                    />
                  </Box>
                </>
              )}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
