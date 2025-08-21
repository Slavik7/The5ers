import { useEffect, useState, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchHoldings } from '../../store/holdingSlice';
import {
  Box,
  CircularProgress,
  Paper,
  Stack,
  Typography,
  Pagination,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import SearchBar from '../../components/stocks/SearchBar';
import StockList from '../../components/stocks/StockList';
import { MAX_STOCKS_PER_PAGE } from '../../lib/consts';
export default function PortfolioPage() {
  const portfolio = useAppSelector((state) => state.holdings);
  const username = useAppSelector((state) => state.auth?.user?.name || '');
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  useEffect(() => {
    if (portfolio.holdings === null && !portfolio.loading) {
      dispatch(fetchHoldings());
    }
  }, [portfolio.holdings, dispatch]);

  const filteredHoldings = useMemo(() => {
    const filtered = !searchTerm
      ? portfolio.holdings || []
      : (portfolio.holdings || []).filter((holding) => {
          const name = holding.name && holding.name.toLowerCase();
          const symbol = holding.symbol && holding.symbol.toLowerCase();
          return name
            ? name.includes(searchTerm.toLowerCase()) ||
                symbol.includes(searchTerm.toLowerCase())
            : false;
        });
    return filtered.length ? filtered.map((f) => ({ ...f, isOwn: true })) : [];
  }, [searchTerm, portfolio.holdings]);

  const paginated = useMemo(() => {
    return filteredHoldings.slice(
      (page - 1) * MAX_STOCKS_PER_PAGE,
      page * MAX_STOCKS_PER_PAGE
    );
  }, [filteredHoldings, page]);

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        hey {username}, your stock portfolio
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" mb={1}>
              Search Stocks
            </Typography>
            <SearchBar onSubmit={(term) => setSearchTerm(term)} />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2, minHeight: 280 }}>
            <Typography variant="h6" mb={1}>
              Stock List
            </Typography>
            <Stack>
              {portfolio.loading ? (
                <Box display="flex" justifyContent="center" py={4}>
                  <CircularProgress />
                </Box>
              ) : filteredHoldings.length ? (
                <>
                  <StockList items={paginated || []} />
                  <Box display="flex" justifyContent="center" mt={1}>
                    <Pagination
                      count={Math.max(
                        1,
                        Math.ceil(filteredHoldings.length / MAX_STOCKS_PER_PAGE)
                      )}
                      page={page}
                      onChange={(_, p) => setPage(p)}
                      color="primary"
                      size="small"
                    />
                  </Box>
                </>
              ) : (
                <Box display="flex" justifyContent="center" py={4}>
                  <Typography>No stocks found</Typography>
                </Box>
              )}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
