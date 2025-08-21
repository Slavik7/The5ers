import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import StockDetailsCard from '../../components/stocks/StockDetailsCard';
import { stocksApi } from '../../api/stocks';
import { QuoteDTO } from '@the5ers/shared-types';

export default function StockDetailsPage() {
  const [stockData, setStockData] = useState<QuoteDTO | null>(null);
  const { symbol = '' } = useParams<{ symbol: string }>();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!symbol) return;
    const fetchData = async () => {
      setLoading(true);
      const data = await stocksApi.getQuote(symbol);
      setStockData(data);
      setLoading(false);
    };
    fetchData();
  }, [symbol]);

  return (
    <Box maxWidth={560} mx="auto">
      <StockDetailsCard data={stockData} loading={loading} />
    </Box>
  );
}
