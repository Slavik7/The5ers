import {
  Card,
  CardContent,
  CardHeader,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { QuoteDTO } from 'shared-types/src/stocks';

type Props = { data: QuoteDTO | null; loading?: boolean };

export default function StockDetailsCard({ data, loading }: Props) {
  const isUp = (data?.change ?? 0) >= 0;
  const ChangeIcon = isUp ? KeyboardArrowUpIcon : KeyboardArrowDownIcon;
  const changeColor = isUp ? 'success.main' : 'error.main';

  return (
    <Card>
      <CardHeader title={data?.symbol} subheader={data?.name || '—'} />
      <CardContent>
        <Stack spacing={1.5}>
          <Typography variant="overline" color="text.secondary">
            Latest price
          </Typography>
          {loading ? (
            <Skeleton width={120} height={36} />
          ) : (
            <Typography variant="h4">
              {data?.price ? data.price.toFixed(2) : '—'}
            </Typography>
          )}

          <Typography variant="overline" color="text.secondary" sx={{ mt: 1 }}>
            Today
          </Typography>
          {loading ? (
            <Skeleton width={160} height={28} />
          ) : (
            <Stack direction="row" spacing={1} alignItems="center">
              <ChangeIcon fontSize="small" color={isUp ? 'success' : 'error'} />
              <Typography sx={{ color: changeColor, fontWeight: 600 }}>
                {data?.change
                  ? (isUp ? '+' : '') + data.change.toFixed(2)
                  : '—'}
                {data?.changePct
                  ? ` (${(isUp ? '+' : '') + data.changePct.toFixed(2)}%)`
                  : ''}
              </Typography>
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
