import { useAnimateOnScroll } from '../hooks/useAnimateOnScroll';

export default function AnimatedSection({ children, className = '', delay = 0, direction = 'up' }) {
  const { ref, visible } = useAnimateOnScroll();

  const transforms = {
    up: 'translateY(30px)',
    down: 'translateY(-30px)',
    left: 'translateX(-30px)',
    right: 'translateX(30px)',
    scale: 'scale(0.95)',
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(0) scale(1)' : transforms[direction],
        transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
