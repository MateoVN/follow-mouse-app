import { useCallback, useEffect, useRef, useState } from "react"

export function useFollowMouse () {
    const [enabled, setEnabled] = useState(false)
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const containerRef = useRef(null)

    // Manejar el cambio de estado del cursor
    const toggleEnabled = useCallback(() => {
        setEnabled(prev => !prev);
    }, []);

    // Efecto para el movimiento del puntero
    useEffect(() => {
        if (!enabled || !containerRef.current) return

        const handleMove = (event) => {
            // Obtener las coordenadas relativas al contenedor
            const rect = containerRef.current.getBoundingClientRect()
            const x = event.clientX - rect.left
            const y = event.clientY - rect.top
           
            // Verificar si el cursor está dentro del área del contenedor
            if (x >= 0 && x <= 500 && y >= 0 && y <= 500) {
                setPosition({ x, y })
            } else {
                // Si está fuera, ocultar el cursor
                setPosition({ x: -100, y: -100 })
            }
        }

        window.addEventListener('pointermove', handleMove)

        return () => { 
            window.removeEventListener('pointermove', handleMove)
        }
    }, [enabled])

    // Efecto para mostrar/ocultar el cursor
    useEffect(() => {
        document.body.classList.toggle('no-cursor', enabled)

        return () => {
            document.body.classList.remove('no-cursor')
        }
    }, [enabled])

    return{
        containerRef,
        position,
        enabled,
        toggleEnabled,
    }
}