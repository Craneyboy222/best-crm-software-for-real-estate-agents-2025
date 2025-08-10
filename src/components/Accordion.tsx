import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border rounded mb-2">
      <div
        className="p-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        role="button"
        aria-label={`Accordion toggle ${title}`}
      >
        <h3>{title}</h3>
      </div>
      {isOpen && <div className="p-4 border-t">{children}</div>}
    </div>
  );
};

export default Accordion;
