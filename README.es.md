# 🖱️ Componente Rastreador de Mouse (React)

Inspirado en el curso de React de Midudev, con mejoras prácticas y enfoque profesional.

## Descripción General

Esta aplicación React implementa un componente interactivo que sigue el cursor del mouse dentro de un contenedor definido. Se utilizan conceptos clave como hooks personalizados, manejo de eventos, interacción con el DOM y optimización de rendimiento.

## ✨ Características

- 🖱️ **Seguimiento del cursor fluido**
- ✅ **Funcionalidad para activar/desactivar**
- 🧠 **Detección de límites** (contenedor de 500x500)
- 🎨 **Feedback visual del estado**
- ⚙️ **Rendimiento optimizado con limpieza de eventos**

## 🔧 Detalles de Implementación

### 🧠 Hook Personalizado: `useFollowMouse.js`

Encapsula la lógica de seguimiento del mouse:

```js
export function useFollowMouse() {
  const [enabled, setEnabled] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const toggleEnabled = useCallback(() => {
    setEnabled(prev => !prev);
  }, []);

  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    const handleMove = (event) => {
      const rect = containerRef.current.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x >= 0 && x <= 500 && y >= 0 && y <= 500) {
        setPosition({ x, y });
      } else {
        setPosition({ x: -100, y: -100 });
      }
    };

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, [enabled]);

  useEffect(() => {
    document.body.classList.toggle('no-cursor', enabled);
    return () => document.body.classList.remove('no-cursor');
  }, [enabled]);

  return { containerRef, position, enabled, toggleEnabled };
}
```

### 🧩 Componente: `FollowMouse.jsx`

```jsx
export function FollowMouse() {
  const { 
    enabled, 
    position, 
    toggleEnabled, 
    containerRef 
  } = useFollowMouse();

  return (
    <section className="follow-mouse-wrapper">
      <div className="follow-mouse-container" ref={containerRef}>
        <div 
          className="follow-mouse-cursor"
          style={{ 
            transform: `translate(${position.x}px, ${position.y}px)`,
            opacity: enabled ? 0.8 : 0
          }}
        />
      </div>

      <button 
        className={`follow-mouse-toggle ${enabled ? 'active' : ''}`}
        onClick={toggleEnabled}
      >
        {enabled ? 'Desactivar' : 'Activar'} Seguimiento
      </button>
    </section>
  );
}
```

## ✅ Buenas Prácticas Aplicadas

- **Separación de lógica y presentación**  
  Hook para lógica + componente para UI
- **Optimización del rendimiento**  
  Limpieza de eventos, `useCallback`, eventos condicionales
- **Mejora de experiencia de usuario**  
  Transiciones suaves, detección de bordes, estados visuales

## 🛠️ Instalación y Uso

```bash
git clone https://github.com/tu-repo/mouse-tracker.git
cd mouse-tracker
npm install
npm run dev
```

## 📚 Conceptos Aplicados del Curso de Midudev

- Creación de Hooks personalizados
- useRef para acceder al DOM
- useEffect para efectos secundarios
- useCallback para memorizar funciones
- Manejo de eventos
- Composición de componentes
- Integración JS + CSS

## 🚀 Posibles Mejoras

- Control de sensibilidad
- Modos de seguimiento
- Mostrar coordenadas
- Presets de animación
- Soporte para móviles
- Movimiento con aceleración

## 🙌 Agradecimiento

Este proyecto aplica y extiende los conceptos del curso de React de [Midudev](https://midu.dev/), demostrando cómo llevar una idea didáctica a un componente útil y profesional.