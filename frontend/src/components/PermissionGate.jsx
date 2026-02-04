import React from 'react'

const PermissionGate = ({ permission, children, fallback = null }) => {
  if (!permission) return fallback
  return <>{children}</>
}

export default PermissionGate