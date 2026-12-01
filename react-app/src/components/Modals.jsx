import { useEffect, useRef } from 'react';
import { CheckIcon } from './Icons';

export function ImageModal({ image, title, onClose }) {
  const closeBtnRef = useRef(null);
  const isOpen = Boolean(image);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.classList.add('modal-open');
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 40);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal-overlay${isOpen ? ' show' : ''}`}
      id="certModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certModalTitle"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box modal-box-wide">
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
        {image && <img className="cert-modal-img" src={image} alt={title} />}
        <h3 id="certModalTitle">{title || 'Preview'}</h3>
      </div>
    </div>
  );
}

export function ThanksModal({ message, onClose }) {
  const closeBtnRef = useRef(null);
  const isOpen = Boolean(message);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.classList.add('modal-open');
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 40);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal-overlay${isOpen ? ' show' : ''}`}
      id="thanksModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thanksModalHeading"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="modal-icon-circle" aria-hidden="true">
          <CheckIcon />
        </div>
        <h3 id="thanksModalHeading">Message Sent!</h3>
        <p>{message}</p>
      </div>
    </div>
  );
}
