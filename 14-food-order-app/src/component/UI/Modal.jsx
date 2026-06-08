
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function Modal({ children, open , onClose, className = '' }) {
    const dialog = useRef();

    useEffect(() => {
        const modal = dialog.current;
        if (open) {
            modal.showModal();
        } else {
            modal.close();
        };
        // In tutorial, there is written cleanup function but this if-else is better here than a cleanup function. So i used if-else instead of cleanup. Both works the same.

    }, [open]);

    return createPortal(
        <dialog ref={dialog} className={`modal ${className}`} onClose={onClose}>
            {children}
        </dialog >,
        document.getElementById('modal'));
}
