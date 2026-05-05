import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2} from 'lucide-react'

interface ToastUIProps {
  id: string | number
  message?: string
}

const ToastUI: React.FC<ToastUIProps> = ({  message }) => {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="relative flex w-full max-w-md items-center gap-4 rounded-2xl bg-[#202124] p-5 shadow-2xl ring-1 ring-[#3c4043]">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-green-500">
        <CheckCircle2 className="h-7 w-7" />
      </motion.div>

      <div className="flex-1 overflow-hidden">
        <h3 className="text-lg font-bold text-white">Transaction Confirmed!</h3>
        <p className="truncate text-sm text-[#9aa0a6]">{message || 'Transaction successful.'}</p>
      </div>

    </motion.div>
  )
}

export default ToastUI
