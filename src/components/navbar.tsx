import { getSession } from "@/actions";
import NavbarClient from "./navbarClient";
import LogoutForm from "./logoutForm";

const Navbar = async () => {
  const session = await getSession();
  const safeSession = {
    isLoggedIn: !!session.isLoggedIn,
    username: session.username ?? null,
  };

  return (
    <nav style={{ padding: 12 }}>
      <NavbarClient session={safeSession} />
      {safeSession.isLoggedIn && <LogoutForm />}
    </nav>
  );
};

export default Navbar;