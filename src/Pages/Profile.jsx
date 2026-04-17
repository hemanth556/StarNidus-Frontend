import React from 'react'
import Button from '../Components/Common/Button'
import ErrorState from '../Components/Common/ErroeState'
import EmptyState from '../Components/Common/EmptyState'
import ConfirmModal from '../Components/Common/ConfirmationModal'

function Profile() {
  return (
    <div className='flex items-center justify-center min-h-[calc(100vh-64px)]'>
       <ConfirmModal
  isOpen={open}
  title="Remove connection?"
  message="You won’t be able to undo this."
  confirmText="Remove"
  
  onCancel={() => setOpen(false)}
/>
    </div>
  )
}

export default Profile