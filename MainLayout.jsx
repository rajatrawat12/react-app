

import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div>
      {/* your header / sidebar / nav */}
      <header>My App Header</header>

      {/* nested routes will render here */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;