import { useQuasar } from 'quasar';

export function useNotify() {
  const $q = useQuasar();

  function notifySuccess(message: string) {
    $q.notify({ type: 'positive', message });
  }

  function notifyError(message: string) {
    $q.notify({ type: 'negative', message });
  }

  return { notifySuccess, notifyError };
}
