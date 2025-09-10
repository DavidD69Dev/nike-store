import React, { useState } from "react";
import Logo from "../assets/logo2.png";
import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import { FaRegUser } from "react-icons/fa";
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";
import ResponsiveMenu from "./ResponsiveMenu";
import { UpdateFollower } from "react-mouse-follower";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

export const NavbarMenu = [
  {
    id: 1,
    title: "Home",
    link: "/",
  },
  {
    id: 2,
    title: "Mens",
    link: "/men",
  },
  {
    id: 3,
    title: "Womens",
    link: "/women",
  },
  {
    id: 4,
    title: "Kids",
    link: "/kid",
  },
  {
    id: 5,
    title: "Contact",
    link: "/contact",
  },
];

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div className="text-white py-8">
      <div className="container-center flex justify-between items-center">
        <div className="">
          <img src={Logo} alt="" className="max-w-[100px] invert" />
        </div>
        <div className="hidden md:block ml-auto">
          <ul className="flex items-center gap-4 relative z-40">
            {NavbarMenu.map((item, index) => (
              <li key={index}>
                <UpdateFollower
                  mouseOptions={{
                    backgroundColor: "white",
                    zIndex: 9999,
                    followSpeed: 1.5,
                    scale: 5,
                    mixBlendMode: "difference",
                  }}
                >
                  <Link
                    to={item.link}
                    className="inline-block text-base font-semibold py-2 px-3 uppercase"
                  >
                    {item.title}
                  </Link>
                </UpdateFollower>
              </li>
            ))}
            <UpdateFollower
              mouseOptions={{
                backgroundColor: "white",
                zIndex: 9999,
                followSpeed: 1.5,
                scale: 5,
                mixBlendMode: "difference",
              }}
            >
              <Link to="/cart">
                <button className="text-xl ps-14 cursor-pointer p-6">
                  <ShoppingCart />
                </button>
              </Link>
                  <SignedOut>
                    <SignInButton  className="font-semibold -translate-y-2"/>
                    <span className=" text-white px-3 py-1 rounded-md cursor-pointer">
                    </span>
                  </SignedOut>
                  <SignedIn>
                    <UserButton />
                  </SignedIn>
            </UpdateFollower>
          </ul>
        </div>
        <div className="flex gap-8 md:hidden z-50">
          <Link to={"/cart"}>
            <ShoppingCart />
          </Link>
          {showMenu ? (
            <HiMenuAlt1
              onClick={toggleMenu}
              className="cursor-pointer transition-all md:hidden z-50"
              size={30}
            />
          ) : (
            <HiMenuAlt3
              onClick={toggleMenu}
              className="cursor-pointer transition-all md:hidden z-50"
              size={30}
            />
          )}
        </div>
        <div></div>
        <ResponsiveMenu showMenu={showMenu} setShowMenu={setShowMenu} />
      </div>
    </div>
  );
};

export default Navbar;
