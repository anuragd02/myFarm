import { cn } from "@/lib/utils"
import Image from "next/image"

interface CustomLogoProps {
  className?: string
  size?: number
}

export function CustomLogo({ className, size = 40 }: CustomLogoProps) {
  return (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      <Image
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/myFarm%20Logo-Photoroom-EPuqgooXteXL6bdiGU2XMkWRSscGUY.png"
        alt="myFarm Logo"
        width={size}
        height={size}
        className="w-full h-full object-contain"
        priority
      />
    </div>
  )
}
