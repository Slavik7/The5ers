import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import ConfirmDialog from './ConfirmDialog';

type ConfirmOptions = {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  color?: 'primary' | 'error';
};

type ConfirmFn = (opts: ConfirmOptions) => Promise<boolean>;
const Ctx = createContext<ConfirmFn | null>(null);

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [opts, setOpts] = useState<ConfirmOptions>({});
  const [resolver, setResolver] = useState<(v: boolean) => void>(
    () => () => {}
  );
  const [busy, setBusy] = useState(false);

  const confirm = useCallback<ConfirmFn>((options) => {
    return new Promise<boolean>((resolve) => {
      setOpts(options);
      setResolver(() => resolve);
      setOpen(true);
    });
  }, []);

  const handleClose = () => {
    if (!busy) {
      setOpen(false);
      resolver(false);
    }
  };
  const handleConfirm = () => {
    setBusy(true);
    resolver(true);
    setBusy(false);
    setOpen(false);
  };

  const value = useMemo(() => confirm, [confirm]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <ConfirmDialog
        open={open}
        loading={busy}
        title={opts.title}
        description={opts.description}
        confirmText={opts.confirmText}
        cancelText={opts.cancelText}
        color={opts.color}
        onClose={handleClose}
        onConfirm={handleConfirm}
      />
    </Ctx.Provider>
  );
}

export function useConfirm() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useConfirm must be used within <ConfirmProvider>');
  return ctx;
}
