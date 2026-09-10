import Modal from './Modal';
import ShutdownNotice from './ShutdownNotice';

interface ShutdownPopupProps {
  open: boolean;
  onClose: () => void;
}

export default function ShutdownPopup({ open, onClose }: ShutdownPopupProps) {
  return (
    <Modal open={open} onClose={onClose} title="A Quick Announcement">
      <ShutdownNotice variant="popup" />
    </Modal>
  );
}
