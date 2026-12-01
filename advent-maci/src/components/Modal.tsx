import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

type ModalProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
};

export default function Modal({ title, onClose, children, wide = false }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  // Capture the trigger before React mounts and focuses the dialog's close button.
  const trigger = useRef(document.activeElement as HTMLElement | null);

  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      trigger.current?.focus();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`modal ${wide ? 'wide' : ''}`}
      aria-labelledby="modal-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="modal-content">
        <button className="icon-button close" aria-label="Cerrar" onClick={onClose} autoFocus>
          <X />
        </button>
        <h2 id="modal-title" className="sr-only">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
