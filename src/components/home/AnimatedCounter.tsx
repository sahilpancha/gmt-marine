'use client'
import { useEffect, useRef, useState } from "react"

export const AnimatedCounter = ({ value, duration = 2000 }: any) => {
    const [count, setCount] = useState(0)
    const [isVisible, setIsVisible] = useState(false)
    const counterRef = useRef(null)

    // Check whether value contains at least 1 numeric digit
    const isNumericValue = /\d/.test(value);

    // Parse the number from string (handles "10+", "50+", "100K+", "99.8%")
    const parseValue = (val: any) => {
        const numStr = val.replace(/[^0-9.]/g, '')
        return parseFloat(numStr)
    }


    // Format the number back to original style
    const formatValue = (num: any) => {
        if (typeof value === "string" && value.includes("%")) {
            return value;
        }
        
        if (value.includes('K')) {
            return `${Math.floor(num)}K+`
        } else if (value.includes('%')) {
            return `${num.toFixed(1)}%`
        } else if (value.includes('+')) {
            return `${Math.floor(num)}+`
        }
        return Math.floor(num).toString()
    }

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                }
            },
            { threshold: 0.1 }
        )

        if (counterRef.current) {
            observer.observe(counterRef.current)
        }

        return () => {
            if (counterRef.current) {
                observer.unobserve(counterRef.current)
            }
        }
    }, [])

    useEffect(() => {
        if (!isVisible) return

        const targetValue = parseValue(value)
        const startTime = Date.now()
        const startValue = 0

        const animate = () => {
            const now = Date.now()
            const progress = Math.min((now - startTime) / duration, 1)

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4)
            const currentValue = startValue + (targetValue - startValue) * easeOutQuart

            setCount(currentValue)

            if (progress < 1) {
                requestAnimationFrame(animate)
            }
        }

        animate()
    }, [isVisible, value, duration])

    return (
        <span ref={counterRef}>
            {/* {formatValue(count)} */}
            {isNumericValue ? formatValue(count) : value}
        </span>
    )
}