// frontend/src/components/Toast.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FiCheckCircle, FiAlertCircle, FiX } from 'react-icons/fi';
import { clearToast } from '../redux/toast';

export default function Toast() {
  const dispatch = useDispatch();
  const toast = useSelector((s) => s.toast);

  if (!toast.message) return null;

  const isErr = toast.type === 'error';

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 shadow-lg border bg-neutral-900 text-white border-neutral-800 text-sm">
      {isErr ? (
        <FiAlertCircle className="w-4 h-4 text-red-400 shrink-0" />
      ) : (
        <FiCheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
      )}
      <span>{toast.message}</span>
      <button
        onClick={() => dispatch(clearToast())}
        aria-label="Close notification"
        className="ml-2 text-neutral-400 hover:text-white"
      >
        <FiX className="w-4 h-4" />
      </button>
    </div>
  );
}