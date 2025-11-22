import React, { useState, useEffect, useCallback } from 'react';

const AIGroundingOverlay = ({
  enabled = false,
  gridSize = 8,
  gridColor = 'rgba(255, 0, 0, 0.15)',
  targetSelectors = ['button', 'input', 'img', 'section', 'div[class*="card"]'],
}) => {
  const [anchors, setAnchors] = useState([]);

  // 核心算法：扫描页面元素并生成锚点坐标
  const scanElements = useCallback(() => {
    if (!enabled || typeof document === 'undefined') return;

    const newAnchors = [];
    let counter = 1;
    const elements = document.querySelectorAll(targetSelectors.join(','));

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const isVisible =
        rect.width > 10 &&
        rect.height > 10 &&
        rect.top >= 0 &&
        rect.left >= 0;

      if (isVisible) {
        newAnchors.push({
          id: `A-${String(counter).padStart(2, '0')}`,
          top: rect.top + window.scrollY,
          left: rect.left + window.scrollX,
          width: rect.width,
          height: rect.height,
          element: el,
        });
        counter += 1;
      }
    });

    setAnchors(newAnchors);
  }, [enabled, targetSelectors]);

  // 监听窗口变化重新计算
  useEffect(() => {
    if (!enabled) return undefined;
    scanElements();
    window.addEventListener('resize', scanElements);
    window.addEventListener('scroll', scanElements, { passive: true });
    return () => {
      window.removeEventListener('resize', scanElements);
      window.removeEventListener('scroll', scanElements);
    };
  }, [enabled, scanElements]);

  // 交互功能：点击锚点复制“元素指纹”给 AI
  const handleAnchorClick = (anchor) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;

    const computedStyle = window.getComputedStyle(anchor.element);
    const elementInfo = `
[Target Element]: ${anchor.id}
[Tag]: <${anchor.element.tagName.toLowerCase()}>
[Box Model]:
  - Width: ${computedStyle.width}
  - Height: ${computedStyle.height}
  - Margin: ${computedStyle.margin}
  - Padding: ${computedStyle.padding}
[Flex/Grid Context]: 
  - Display: ${computedStyle.display}
  - Justify: ${computedStyle.justifyContent}
  - Align: ${computedStyle.alignItems}
    `.trim();

    navigator.clipboard.writeText(elementInfo).then(() => {
      alert(`已复制 ${anchor.id} 的数据！快去粘贴给 AI 吧。`);
    });
  };

  if (!enabled) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 99999,
        overflow: 'hidden',
      }}
    >
      {/* Layer 1: G-网格线 */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundImage: `
          linear-gradient(to right, ${gridColor} 1px, transparent 1px),
          linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)
        `,
          backgroundSize: `${gridSize}px ${gridSize}px`,
        }}
      />

      {/* Layer 2: A-锚点标签 */}
      {anchors.map((anchor) => (
        <div
          key={anchor.id}
          onClick={() => handleAnchorClick(anchor)}
          style={{
            position: 'absolute',
            top: anchor.top,
            left: anchor.left,
            background: '#ff0050',
            color: 'white',
            fontSize: '10px',
            padding: '2px 4px',
            borderRadius: '2px',
            pointerEvents: 'auto',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            transform: 'translate(-50%, -50%)',
            zIndex: 100000,
          }}
        >
          {anchor.id}
        </div>
      ))}
    </div>
  );
};

export default AIGroundingOverlay;


