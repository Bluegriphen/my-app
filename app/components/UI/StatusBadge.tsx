import React from 'react'

const StatusBadge = () => {
  return (
    <div className='flex items-center gap-1 rounded-[99px] bg-status-active-bg px-4'>
        <div className='h-[6px] w-[6px] rounded-full bg-status-active'/>
        <span className='text-status-active text-[11px] font-semibold'>In Progress</span>
    </div>
  )
}

export default StatusBadge
