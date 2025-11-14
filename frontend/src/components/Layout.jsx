import NavigationBar from './NavigationBar.jsx';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <NavigationBar />
      <main>{children}</main>
    </div>
  );
};

export default Layout;

