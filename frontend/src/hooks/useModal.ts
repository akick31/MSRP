import { useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ModalId } from '../types';

export function useModal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeModal = searchParams.get('modal') as ModalId | null;

  const openModal = useCallback((id: ModalId) => {
    setSearchParams({ modal: id }, { replace: false });
  }, [setSearchParams]);

  const closeModal = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const switchModal = useCallback((id: ModalId) => {
    setSearchParams({ modal: id }, { replace: true });
  }, [setSearchParams]);

  return { activeModal, openModal, closeModal, switchModal };
}
