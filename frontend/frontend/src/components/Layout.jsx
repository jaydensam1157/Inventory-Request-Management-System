import Navbar from './Navbar';

const Layout = ({ children }) => (
  <>
    <Navbar />
    <main className="container">
      {children}
      <footer className="footer">
        <span>🎄</span> Happy Holidays from the Inventory Elves <span>🎁</span>
      </footer>
    </main>
  </>
);

export default Layout;
