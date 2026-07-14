import { toast } from 'react-toastify'

// Envuelve react-toastify con estilos y textos consistentes en español
export function useToast() {
  return {
    success: (msg) => toast.success(msg),
    error: (msg) => toast.error(msg),
    info: (msg) => toast.info(msg),
    warning: (msg) => toast.warning(msg)
  }
}
