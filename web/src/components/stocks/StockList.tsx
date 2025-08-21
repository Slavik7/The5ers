import { Fragment } from 'react';
import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from '@mui/material';
import StockItem from './StockItem';
import {
  HoldingStockDTO,
  StockItem as StockItemType,
} from '@the5ers/shared-types';

import { useConfirm } from '../../ui/ConfirmProvider';
import { useStockActions } from '../../hooks/useStockActions';
type Props = {
  items?: StockItemType[];
  emptyText?: string;
};

export default function StockList({
  items,

  emptyText = 'No stocks yet. Try adding one.',
}: Props) {
  if (!items?.length) {
    return (
      <List dense>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemText primary={emptyText} />
          </ListItemButton>
        </ListItem>
      </List>
    );
  }
  const confirm = useConfirm();
  const { add, remove, isBusy } = useStockActions();

  async function handleRemove(sym: string) {
    const ok = await confirm({
      title: 'Remove stock',
      description: `Remove ${sym} from your portfolio?`,
      confirmText: 'Remove',
      color: 'error',
    });
    if (ok) await remove(sym);
  }

  async function handleAdd(stock: HoldingStockDTO) {
    const ok = await confirm({
      title: 'Add stock',
      description: `Add ${stock.symbol} to your portfolio?`,
      confirmText: 'Add',
      color: 'primary',
    });
    if (ok) await add(stock);
  }

  return (
    <List dense>
      {items?.map((r, i) => (
        <Fragment key={r.symbol}>
          {i > 0 && <Divider component="li" />}
          <StockItem
            symbol={r.symbol}
            name={r.name}
            price={r?.price}
            changePct={r?.changePct}
            exchange={r?.exchange}
            isOwn={r?.isOwn}
            onAdd={(holding) => handleAdd(holding)}
            onRemove={(symbol) => handleRemove(symbol)}
            isBusy={isBusy(r.symbol)}
            to={`/stock/${encodeURIComponent(r.symbol)}`}
          />
        </Fragment>
      ))}
    </List>
  );
}
