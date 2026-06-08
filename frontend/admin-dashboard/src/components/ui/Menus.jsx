import { createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
import { HiEllipsisVertical } from "react-icons/hi2";
import { useOutsideClick } from "../../hooks/useOutsideClick";
import { Link } from "react-router-dom";

const MenuContext = createContext();

function Menus({ children }) {
  const [openId, setOpenId] = useState("");
  const [position, setPosition] = useState(null);

  const close = () => setOpenId("");
  const open = setOpenId;

  return (
    <MenuContext.Provider
      value={{ openId, close, open, position, setPosition }}
    >
      <div className=" flex items-center justify-end">{children}</div>
    </MenuContext.Provider>
  );
}

function Toggle({ id }) {
  const { openId, close, open, setPosition } = useContext(MenuContext);

  function handleClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    setPosition({
      x: window.innerWidth - rect.width - rect.x,
      y: rect.height + rect.y + 8,
    });

    openId === "" || openId !== id ? open(id) : close();
  }

  return (
    <button
      type="button"
      className="bg-none border-none p-1.5 rounded-md hover:transition-all hover:-translate-y-0.5 hover:duration-300 hover:bg-accent hover:shadow  hover:shadow-slate-700 active:translate-y-0 active:scale-[0.9]"
      onClick={handleClick}
    >
      <HiEllipsisVertical className="w-6 h-6" />
    </button>
  );
}

function List({ id, children }) {
  const { openId, position, close } = useContext(MenuContext);
  const ref = useOutsideClick(close);

  if (openId !== id) return null;

  return createPortal(
    <ul
      className="fixed border border-foreground rounded shadow-lg shadow-slate-700 bg-secondary "
      ref={ref}
      style={{
        right: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {children}
    </ul>,
    document.body,
  );
}

function Button({ children, icon, onClick, rest, type = "button", to }) {
  const { close } = useContext(MenuContext);

  function handleClick() {
    onClick?.();
    close();
  }

  return (
    <li>
      {type === "button" ? (
        <button
          className="w-full text-left text-sm bg-none rounded border-none py-2 px-4  flex items-center gap-3 hover:bg-primary hover:text-success-foreground hover:transition-all hover:duration-300"
          onClick={handleClick}
          {...rest}
        >
          {icon}
          <span className="*:hover:transition-all *:hover:duration-300">
            {children}
          </span>
        </button>
      ) : (
        <Link
          to={to}
          className="w-full text-left text-sm bg-none rounded border-none py-2 px-4  flex items-center gap-3 hover:bg-primary hover:text-success-foreground hover:transition-all hover:duration-300"
          onClick={handleClick}
          {...rest}
        >
          {icon}
          <span className="*:hover:transition-all *:hover:duration-300">
            {children}
          </span>
        </Link>
      )}
    </li>
  );
}

Menus.Toggle = Toggle;
Menus.List = List;
Menus.Button = Button;

export default Menus;
