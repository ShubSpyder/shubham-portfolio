'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => setIsOpen((prev) => !prev);

  return (
    <div className="drawer lg:drawer-open">
      <input
        id="my-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={isOpen}
        onChange={toggleDrawer}
      />

      <div className="drawer-content flex flex-col">
        <Header toggleDrawer={toggleDrawer} />

        <main className="p-6 pt-10 lg:pt-0 lg:max-w-[900px] max-w-[100vw] mx-auto">
          {children}
        </main>
      </div>

      <div className="drawer-side z-40">
        <label
          aria-label="close sidebar"
          className="drawer-overlay"
          onClick={toggleDrawer}
        ></label>
        <Sidebar onNavigate={toggleDrawer} />
      </div>
    </div>
  );
};

export default AppShell;
