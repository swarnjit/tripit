import { cn } from "lib/utils";
import { Link, NavLink } from "react-router";
import { sidebarItems } from "~/constants";

const NavItems = ({ handleClick }: { handleClick?: () => void }) => {
  const user = {
    name: "John",
    email: "contact@jsmastery.com",
    imageUrl: "/assets/images/david.webp",
  };
  return (
    <section className="nav-items">
      <Link to="/" className="p-5 flex flex-row items-center justify-center">
        <img src="/assets/icons/logoHD.png" alt="logo" className="h-8 w-24" />
      </Link>
      <div className="container">
        <nav>
          {sidebarItems.map(({ id, href, icon, label }) => (
            <NavLink to={href} key={id}>
              {({ isActive }: { isActive: boolean }) => (
                <div
                  className={cn(
                    "nav-item bg-linear-to-r hover:from-blue-100 hover:to-purple-100",
                    {
                      "bg-linear-to-r from-main-50 to-main font-semibold py-2 px-4 rounded-lg shadow-md hover:from-blue-600 hover:to-purple-600 hover:text-white transition duration-300 text-black ":
                        isActive,
                    }
                  )}
                >
                  <img
                    src={icon}
                    alt={label}
                    className={`size-6 group-hover:invert ${
                      isActive ? "brightness-0 invert" : "text-dark-200"
                    }`}
                  />
                  {label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>
        <footer className="nav-footer">
          <img
            src={user?.imageUrl || "/assets/images/david.webp"}
            alt={user?.name || "David"}
            referrerPolicy="no-referrer"
          />

          <article>
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
          </article>

          <button className="cursor-pointer">
            <img
              src="/assets/icons/logout.svg"
              alt="logout"
              className="size-6"
            />
          </button>
        </footer>
      </div>
    </section>
  );
};

export default NavItems;
