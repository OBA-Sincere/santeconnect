import React from 'react';

export interface WebHeadProps {
  title: string;
  sub?: string;
  sync?: React.ReactNode;
}

export function WebHead({ title, sub, sync }: WebHeadProps) {
  return (
    <div className="web-head">
      <div>
        <h1>{title}</h1>
        {sub && <div className="sub">{sub}</div>}
      </div>
      {sync}
    </div>
  );
}
