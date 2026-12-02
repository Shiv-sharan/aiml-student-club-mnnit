import { useEffect } from 'react';

/**
 * Attaches smooth pointer-driven 3D perspective tilt on cards with `.tilt-3d-card`
 * (excluding continuously floating hero badges).
 */
export function useTilt3D() {
  useEffect(() => {
    let activeCard = null;

    function handleMouseMove(e) {
      const card = e.target.closest?.('.tilt-3d-card:not(.float-3d-badge)');
      if (activeCard && activeCard !== card) {
        activeCard.style.transform = '';
        activeCard = null;
      }
      if (!card) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - y) * 9;
      const ry = (x - 0.5) * 9;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      activeCard = card;
    }

    function handleMouseLeave() {
      if (activeCard) {
        activeCard.style.transform = '';
        activeCard = null;
      }
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
}
