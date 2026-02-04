import React from 'react'

const ActionButton = ({ permission, onClick, children, className = '', icon: Icon }) => {
  if (!permission) return null

  return (
    <button onClick={onClick} className={className}>
      {Icon && <Icon size={18} style={{ display: 'inline', marginRight: '8px' }} />}
      {children}
    </button>
  )
}

export default ActionButton