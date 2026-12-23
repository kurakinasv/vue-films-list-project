import { useQuasar } from 'quasar';
import { useNotify } from '@/composables/useNotify';
import { useFilmsStore } from '@/stores/films';
import type { Film } from '@/types/film';

export function useFilmDelete(onDeleted?: () => void) {
  const $q = useQuasar();
  const filmsStore = useFilmsStore();
  const { notifySuccess, notifyError } = useNotify();

  async function deleteFilm(film: Film) {
    try {
      await filmsStore.removeFilm(film.id);
      notifySuccess('Фильм удалён');
      onDeleted?.();
    } catch {
      notifyError('Не удалось удалить фильм');
    }
  }

  function confirmDelete(film: Film) {
    $q.dialog({
      title: 'Удаление фильма',
      message: `Удалить фильм «${film.title}»?`,
      cancel: { label: 'Отмена', flat: true },
      ok: { label: 'Удалить', color: 'negative' },
      persistent: true,
    }).onOk(() => {
      void deleteFilm(film);
    });
  }

  return { confirmDelete };
}
