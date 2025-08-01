import { useFollowMouse } from "../hooks/useFollowMouse"
import "./FollowMouse.css"

export function FollowMouse() {

    const {
    enabled, 
    position, 
    toggleEnabled, 
    containerRef
    } = useFollowMouse()

  return (
    <section style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center"}}>

        <div className="follow-mouse-container" ref={containerRef}>
        {/* Elemento que sigue al cursor */}
        <div 
            className="follow-mouse-cursor"
            style={{transform: `translate(${position.x}px, ${position.y}px)`}}
        />
        </div>
         <button 
            className="follow-mouse-toggle"
            onClick={toggleEnabled} 
        >
            {enabled ? 'Desactivar' : 'Activar'} Seguir puntero
        </button>
    </section>
  )
}