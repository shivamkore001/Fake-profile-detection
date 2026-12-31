"use client"

import * as React from "react"
import Image from 'next/image'
import { cn } from "@/lib/utils"

// Lightweight avatar components that avoid external Radix dependency.
const Avatar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full', className)} {...props}>
    {children}
  </div>
))
Avatar.displayName = 'Avatar'

const AvatarImage = React.forwardRef<HTMLImageElement, React.ImgHTMLAttributes<HTMLImageElement>>(({ className, src, alt, ...props }, ref) => (
  // next/image requires a string src; fallback to simple img if not usable
  src ? (
    // use next/image for optimization when available
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref as any} className={cn('aspect-square h-full w-full object-cover', className)} src={src as string} alt={alt} {...props} />
  ) : null
))
AvatarImage.displayName = 'AvatarImage'

const AvatarFallback = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn('flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground', className)} {...props}>
    {children ?? '👤'}
  </div>
))
AvatarFallback.displayName = 'AvatarFallback'

export { Avatar, AvatarImage, AvatarFallback }
