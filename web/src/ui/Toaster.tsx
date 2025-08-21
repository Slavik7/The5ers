import { Alert, Snackbar } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { removeToast } from '../store/toastSlice';

export default function Toaster() {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector((s) => s.toasts);

  return (
    <>
      {toasts.map((t) => (
        <Snackbar
          key={t.id}
          open
          autoHideDuration={t.duration ?? 3000}
          onClose={() => dispatch(removeToast(t.id))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => dispatch(removeToast(t.id))}
            severity={t.severity ?? 'success'}
            variant="filled"
          >
            {t.message}
          </Alert>
        </Snackbar>
      ))}
    </>
  );
}
