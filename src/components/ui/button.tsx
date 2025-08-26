import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'ghost' | 'secondary'
  size?: 'sm' | 'md' | 'lg' | 'icon'
}

export const Button: React.FC<ButtonProps> = ({ variant = 'default', size = 'md', className = '', children, ...rest }) => {
  const base = 'inline-flex items-center justify-center rounded-md border text-sm font-medium transition-colors focus:outline-none'
  const variants: Record<string, string> = {
    default: 'bg-purple-600 text-white hover:bg-purple-700 border-transparent',
    outline: 'bg-transparent text-gray-800 border-gray-300 hover:bg-gray-50',
    ghost: 'bg-transparent text-gray-700 border-transparent hover:bg-gray-100',
    secondary: 'bg-gray-700 text-white hover:bg-gray-800 border-transparent'
  }
  const sizes: Record<string, string> = {
    sm: 'h-8 px-3',
    md: 'h-9 px-4',
    lg: 'h-10 px-6',
    icon: 'h-9 w-9 p-0'
  }
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

export default Button


