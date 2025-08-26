import React from 'react'

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & { variant?: 'default' | 'secondary' | 'outline' }

export const Badge: React.FC<BadgeProps> = ({ variant = 'default', className = '', children, ...rest }) => {
  const variants: Record<string, string> = {
    default: 'bg-gray-800 text-white',
    secondary: 'bg-gray-100 text-gray-800',
    outline: 'border border-gray-300 text-gray-700'
  }
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded text-xs ${variants[variant]} ${className}`} {...rest}>
      {children}
    </span>
  )
}

export default Badge


