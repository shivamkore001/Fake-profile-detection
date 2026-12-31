import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'ghost'|'outline'|'default', size?: 'sm'|'md'|'lg' }

export function Button({variant='default', size='md', className='', children, ...rest}: Props){
  const base = 'inline-flex items-center justify-center rounded-md font-medium focus:outline-none'
  const sizes = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-6 py-3'
  }
  const variants: Record<string,string> = {
    default: 'bg-primary text-primary-foreground hover:opacity-95',
    ghost: 'bg-transparent',
    outline: 'border border-border bg-transparent'
  }
  return (
    <button {...rest} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>{children}</button>
  )
}
