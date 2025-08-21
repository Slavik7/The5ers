import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { useState } from 'react';

const EXCHANGES = [
  'NASDAQ',
  'NYSE',
  'AMEX',
  'NYSEAMERICAN',
  'NYSEARCA',
  'OTC',
  'BATS',
];

interface ExchangeSelectProps {
  exchanges: string[];
  setExchanges: (val: string[]) => void;
}
export default function ExchangeSelect({
  exchanges,
  setExchanges,
}: ExchangeSelectProps) {
  const handleExchangeChange = (e: SelectChangeEvent<string[]>) => {
    setExchanges(e.target.value as string[]);
  };

  return (
    <FormControl size="small" sx={{ minWidth: 260 }}>
      <InputLabel id="exch-label">Exchanges</InputLabel>
      <Select
        labelId="exch-label"
        label="Exchanges"
        multiple
        value={exchanges}
        onChange={handleExchangeChange}
        renderValue={(selected) => (selected as string[]).join(', ')}
      >
        {EXCHANGES.map((ex) => (
          <MenuItem key={ex} value={ex}>
            <Checkbox checked={exchanges.includes(ex)} />
            <ListItemText primary={ex} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
