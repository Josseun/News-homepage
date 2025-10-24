import React, { useState } from "react";
import Logo from "../assets/images/logo.svg";
import Menu from "../assets/images/icon-menu.svg";
import MenuClose from "../assets/images/icon-menu-close.svg";

function Nav() {
  function DesktopLayout() {
    return (
      <div>
        <div className="lg:block hidden">
          <div className="text-black w-full flex justify-between font-inter-R text-lg items-center py-10 px-30">
            <div>
              <img src={Logo} alt="Logo" />
            </div>
            <div className="flex gap-10">
              <div className=" hover:text-Soft-red cursor-pointer">Home</div>
              <div className=" hover:text-Soft-red cursor-pointer">New</div>
              <div className=" hover:text-Soft-red cursor-pointer">Popular</div>
              <div className=" hover:text-Soft-red cursor-pointer">
                Trending
              </div>
              <div className=" hover:text-Soft-red cursor-pointer">
                Categories
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function MobileLayout() {
    const [toggle, setToggle] = useState(false);

    return (
      <div>
        <div className="lg:hidden block ">
          <div className="flex w-full justify-between items-center p-5">
            <div>
              <img src={Logo} alt="Logo" />
            </div>
            <div>
              <div>
                {toggle ? (
                  <button onClick={() => setToggle(false)}></button>
                ) : (
                  <button onClick={() => setToggle(true)}>
                    <img src={Menu} alt="" />
                  </button>
                )}
              </div>
              <div>
                {toggle ? (
                  <div className="relative">
                    <div className="absolute flex flex-col gap-10  p-10 bg-Off-white text-Dark-grayish-blue  items-start  h-200 w-[300px] -right-10 -top-20">
                      <button
                        className="absolute right-10 top-15"
                        onClick={() => setToggle(false)}
                      >
                        <img src={MenuClose} alt="" />
                      </button>
                      <div className="flex flex-col mt-40 gap-7 text-xl">
                        <div className=" active:text-Soft-red cursor-pointer">
                          Home
                        </div>
                        <div className=" active:text-Soft-red cursor-pointer">
                          New
                        </div>
                        <div className=" active:text-Soft-red cursor-pointer">
                          Popular
                        </div>
                        <div className=" active:text-Soft-red cursor-pointer">
                          Trending
                        </div>
                        <div className=" active:text-Soft-red cursor-pointer">
                          Categories
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div></div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <DesktopLayout />
      <MobileLayout />
    </div>
  );
}

export default Nav;
