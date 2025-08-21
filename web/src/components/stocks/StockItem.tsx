import {
  Box,
  CircularProgress,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import { Link as RouterLink } from 'react-router-dom';
import { HoldingStockDTO } from '@the5ers/shared-types';

export type StockItemProps = {
  symbol: string;
  name?: string;
  /** latest price, optional */
  price?: number;
  /** today's % change, e.g. 1.23 means +1.23% */
  changePct?: number;
  exchange?: string;
  /** Provide ONE of these to select the action shown on the right */
  onAdd?: (holding: HoldingStockDTO) => void;
  onRemove?: (symbol: string) => void;

  /** Optional link to details (e.g., `/stock/AAPL`) */
  to?: string;

  disabled?: boolean;
  dense?: boolean;
  isOwn?: boolean;
  isBusy?: boolean; // for showing loading state
};

export default function StockItem({
  symbol,
  name,
  price,
  changePct,
  exchange,
  onAdd,
  onRemove,
  to,
  disabled,
  dense,
  isOwn,
  isBusy,
}: StockItemProps) {
  const isUp = typeof changePct === 'number' ? changePct >= 0 : undefined;

  const action =
    !isOwn && onAdd ? (
      <Tooltip title={`Add ${symbol}`}>
        <IconButton
          edge="end"
          color="primary"
          disabled={isBusy}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!isBusy) onAdd({ symbol, name });
          }}
        >
          {isBusy ? <CircularProgress size={18} thickness={4} /> : <AddIcon />}
        </IconButton>
      </Tooltip>
    ) : isOwn && onRemove ? (
      <Tooltip title={`Remove ${symbol}`}>
        <IconButton
          edge="end"
          color="error"
          disabled={isBusy}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!isBusy) onRemove(symbol);
          }}
        >
          {isBusy ? (
            <CircularProgress size={18} thickness={4} />
          ) : (
            <DeleteOutlineIcon />
          )}
        </IconButton>
      </Tooltip>
    ) : null;
  const PrimaryContent = (
    <Box display="flex" alignItems="center" gap={1}>
      <Typography variant="subtitle1" fontWeight={700}>
        {symbol}
      </Typography>
      {typeof changePct === 'number' && (
        <Box
          display="inline-flex"
          alignItems="center"
          gap={0.5}
          sx={{ color: isUp ? 'success.main' : 'error.main' }}
        >
          {isUp ? (
            <TrendingUpIcon fontSize="small" />
          ) : (
            <TrendingDownIcon fontSize="small" />
          )}
          <Typography variant="body2" fontWeight={600}>
            {(isUp ? '+' : '') + changePct.toFixed(2)}%
          </Typography>
        </Box>
      )}
      {exchange && (
        <Typography variant="body2" color="text.secondary">
          · {exchange}
        </Typography>
      )}
      {typeof price === 'number' && (
        <Typography variant="body2" color="text.secondary">
          · ${price.toFixed(2)}
        </Typography>
      )}
    </Box>
  );

  const SecondaryContent = name ? (
    <Typography variant="body2" color="text.secondary">
      {name}
    </Typography>
  ) : undefined;

  return (
    <ListItem
      disablePadding
      secondaryAction={action}
      sx={{ '& .MuiListItemSecondaryAction-root': { right: 8 } }}
    >
      <ListItemButton
        disabled={disabled}
        component={to ? RouterLink : 'div'}
        to={to as any}
        dense={dense}
        sx={{ borderRadius: 1, px: 1.5 }}
      >
        <ListItemText primary={PrimaryContent} secondary={SecondaryContent} />
      </ListItemButton>
    </ListItem>
  );
}
