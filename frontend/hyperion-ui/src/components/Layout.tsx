import React from 'react';
import Masthead from './Masthead';

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-canvas">
      <Masthead />
      <main className="flex-grow">{children}</main>
    </div>
  );
}
