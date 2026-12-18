"use client";

import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

export default function Login() {
    const router = useRouter()
    useEffect(() => {
        document.cookie = 'token=123456789; path=/'
        router.push('/')
    }, [router])
    return (
        <div>
            <p>Logging in...</p>
        </div>
    )
}
