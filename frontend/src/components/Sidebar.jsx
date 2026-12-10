
function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <span>💰</span>
        <div>
          <h2>SpendWise</h2>
          <p>Money Manager</p>
        </div>
      </div>

      <p className="menu-heading">MENU</p>

      <nav className="sidebar-menu">
        <a href="#dashboard" className="active">
          <span>▦</span>
          Dashboard
        </a>

        <a href="#add-transaction">
          <span>＋</span>
          Add Transaction
        </a>

        <a href="#transactions">
          <span>↔</span>
          Transactions
        </a>
      </nav>

      <div className="sidebar-bottom">
        <span>✨</span>
        <p>
          Manage your money.
          <br />
          Build better habits.
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
