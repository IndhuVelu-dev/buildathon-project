```tsx
import React from 'react';

const CybersecurityPanel = ({ items }) => {
  return (
    <div>
      {items.map((item, idx) => (
        <div key={item.id ? item.id : `${item.code}_${idx}`}>
          {/* ...existing code for rendering item... */}
        </div>
      ))}
    </div>
  );
};

export default CybersecurityPanel;
```