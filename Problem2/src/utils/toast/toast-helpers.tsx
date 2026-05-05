import { toast } from 'sonner';
import ToastUI from '@/src/components/ToastUI';

/**
 * @param message
 */
export const showSuccessToast = (message?: string) => {
  toast.custom((t) => <ToastUI id={t} message={message} />);
};
