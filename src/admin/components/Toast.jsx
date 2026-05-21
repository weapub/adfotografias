import { AnimatePresence, motion } from 'framer-motion'
import { FiCheck, FiX, FiAlertCircle } from 'react-icons/fi'

export default function Toast({ toast }) {
  const isSuccess = toast?.type !== 'error'

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className={`fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-5 py-3.5 text-sm font-light shadow-2xl border ${
            isSuccess
              ? 'bg-dark-700 border-accent-gold/30 text-white'
              : 'bg-dark-700 border-red-500/40 text-red-300'
          }`}
        >
          <span className={`flex-shrink-0 ${isSuccess ? 'text-accent-gold' : 'text-red-400'}`}>
            {isSuccess ? <FiCheck size={15} /> : <FiAlertCircle size={15} />}
          </span>
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
