import React from 'react';
import '../Styles/ItemStyle.css';

function ItemScroller() {
  const items = [
    'Kids Accessories for kids',
    'Clips for Adults',
    'Kids stationary',
    'Toys',
    'Sharper for kids',
    'Notebooks',
    'Adult comb',
    'Clips for Adults',
    'Pencil boxes',
  ];

  return (
    <div className="item-scroller">
      <div className="item-scroller__track">
        {/* First copy */}
        <div className="item-scroller__group">
          {items.map((item, index) => (
            <span key={`first-${index}`} className="item-scroller__word">
              • {item}
            </span>
          ))}
        </div>

        {/* Second copy for seamless infinite loop */}
        <div className="item-scroller__group" aria-hidden="true">
          {items.map((item, index) => (
            <span key={`second-${index}`} className="item-scroller__word">
              • {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ItemScroller;
