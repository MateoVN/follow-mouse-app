# 🖱️ Mouse Tracker Component (React)

Inspired by Midudev's React course — enhanced with best practices and real-world improvements.

## Overview

This React app implements an interactive mouse tracking component that follows cursor movement inside a defined container. It showcases key React concepts like custom hooks, event handling, DOM interaction, and performance optimization.

## ✨ Features

- 🖱️ **Smooth cursor tracking**
- ✅ **Toggle on/off functionality**
- 🧠 **Boundary detection** (keeps the tracker within 500x500 container)
- 🎨 **Visual feedback for active states**
- ⚙️ **Optimized performance with cleanup logic**

## 🔧 Implementation Details

### 🧠 Custom Hook: `useFollowMouse.js`

Encapsulates the logic for mouse tracking:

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

### 🧩 Component: `FollowMouse.jsx`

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
        {enabled ? 'Disable' : 'Enable'} Pointer Tracking
      </button>
    </section>
  );
}
```

## ✅ Best Practices Applied

- **Separation of Concerns**  
  Custom hook (logic) + Component (UI)
- **Performance Optimizations**  
  Event cleanup, `useCallback`, conditional listeners
- **User Experience**  
  Smooth transitions, boundary detection, visual states

## 🛠️ Installation & Usage

```bash
git clone https://github.com/your-repo/mouse-tracker.git
cd mouse-tracker
npm install
npm run dev
```

## 📚 Concepts from Midudev's React Course

- Custom Hooks
- useEffect and useCallback
- useRef for DOM manipulation
- Component architecture
- CSS interaction with JS
- Clean separation of logic and presentation

## 🚀 Potential Enhancements

- Sensitivity control
- Tracking modes
- Coordinate display
- Animation presets
- Mobile/touch support
- Velocity-based movement

## 🙌 Acknowledgement

Inspired by the teaching patterns of [Midudev's React course](https://midu.dev/), this project serves as a real-world application of the techniques learned, elevated with best practices.