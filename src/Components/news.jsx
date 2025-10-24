import React from "react";
import HeroImg from "../assets/images/image-web-3-desktop.jpg";
import ImgM from "../assets/images/image-web-3-mobile.jpg";
import Img from "../assets/images/image-gaming-growth.jpg";
import Img1 from "../assets/images/image-retro-pcs.jpg";
import Img2 from "../assets/images/image-top-laptops.jpg";

function News() {
  function DesktopLayout() {
    return (
      <div className="lg:block hidden">
        <div className="mb-20">
          <div className="flex gap-10 px-30">
            <div className="flex flex-col gap-5">
              <img src={HeroImg} alt="The Bright Future of Web 3.0?" />

              <div className="flex justify-between items-center">
                <div className="font-inter-EB text-6xl w-[400px] h-full tracking-wide">
                  The Bright Future of Web 3.0?
                </div>
                <div className="flex flex-col gap-5 w-[500px] tracking-wide text-[22px]">
                  <div>
                    We dive into the next evolution of the web that claims to
                    put the power of the platforms back into the hands of the
                    people. But is it really fulfilling its promise?
                  </div>
                  <button className="text-center p-5 bg-Soft-red font-inter-B font-bold uppercase text-xl  w-50 text-black hover:bg-Very-dark-blue hover:text-white cursor-pointer ">
                    Read more
                  </button>
                </div>
              </div>
            </div>
            <aside>
              <div className="bg-Very-dark-blue p-10 text-Off-white gap-8 flex flex-col h-full w-105">
                <p className="text-4xl text-Soft-orange">New </p>

                <div className="leading-10">
                  <div className="text-xl hover:text-Soft-orange cursor-pointer">
                    Hydrogen VS Electric Cars
                  </div>
                  <div className="text-[18px] text-Grayish-blue">
                    Will hydrogen-fueled cars ever catch up to EVs?
                  </div>
                </div>
                <hr className="text-Dark-grayish-blue" />
                <div className="leading-10">
                  <div className="text-xl hover:text-Soft-orange cursor-pointer">
                    The Downsides of AI Artistry
                  </div>
                  <div className="text-[18px] text-Grayish-blue">
                    What are the possible adverse effects of on-demand AI image
                    generation?
                  </div>
                </div>
                <hr className="text-Dark-grayish-blue" />
                <div className="leading-10">
                  <div className="text-xl hover:text-Soft-orange cursor-pointer">
                    Is VC Funding Drying Up?
                  </div>
                  <div className="text-[18px] text-Grayish-blue">
                    Private funding by VC firms is down 50% YOY. We take a look
                    at what that means.
                  </div>
                </div>
              </div>
            </aside>
          </div>
          <div className="flex w-full gap-10 px-25 mt-10">
            <div className="flex justify-center items-center gap-5">
              <img src={Img1} alt="" width={100} />
              <div className="w-80">
                <div className="text-xl text-Soft-red font-bold font-inter-B">
                  01
                </div>
                <div className="text-2xl font-bold font-inter-B hover:text-Soft-red cursor-pointer ">
                  Reviving Retro PCs
                </div>
                <div className="text-lg w-64 ">
                  What happens when old PCs are given modern upgrades?
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center gap-5">
              <img src={Img2} alt="" width={100} />
              <div className="w-80">
                <div className="text-xl text-Soft-red font-bold font-inter-B">
                  02
                </div>
                <div className="text-2xl font-bold font-inter-B hover:text-Soft-red cursor-pointer ">
                  Top 10 Laptops of 2022
                </div>
                <div className="text-lg w-64 ">
                  Our best picks for various needs and budgets.
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center gap-5">
              <img src={Img} alt="" width={100} />
              <div className="w-80">
                <div className="text-xl text-Soft-red font-bold font-inter-B">
                  03
                </div>
                <div className="text-2xl font-bold font-inter-B hover:text-Soft-red cursor-pointer ">
                  The Growth of Gaming
                </div>
                <div className="text-lg w-64 ">
                  How the pandemic has sparked fresh opportunities.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function MobileLayout() {
    return (
      <div className="lg:hidden block">
        <div className="mb-20">
          <div className="">
            <div>
              <div className="flex justify-center items-center">
                <img
                  src={ImgM}
                  alt="The Bright Future of Web 3.0?"
                  width={390}
                />
              </div>

              <div className="flex flex-col justify-center w-full px-5 items-center mt-4 gap-4">
                <div className="font-inter-EB text-5xl tracking-wide">
                  The Bright Future of Web 3.0?
                </div>
                <div className="flex flex-col gap-5 tracking-wide text-[17px]">
                  <div>
                    We dive into the next evolution of the web that claims to
                    put the power of the platforms back into the hands of the
                    people. But is it really fulfilling its promise?
                  </div>
                  <button className="text-center p-3 bg-Soft-red font-inter-B font-bold uppercase text-xl  w-50 text-black hover:bg-Very-dark-blue hover:text-white cursor-pointer ">
                    Read more
                  </button>
                </div>
              </div>
            </div>
            <aside className="flex justify-center items-center my-10 mb-20">
              <div className="bg-Very-dark-blue p-5 text-Off-white gap-8 flex flex-col h-full w-85">
                <p className="text-3xl text-Soft-orange">New </p>

                <div className="leading-10">
                  <div className="text-2xl hover:text-Soft-orange cursor-pointer">
                    Hydrogen VS Electric Cars
                  </div>
                  <div className="text-[16px] text-Grayish-blue">
                    Will hydrogen-fueled cars ever catch up to EVs?
                  </div>
                </div>
                <hr className="text-Dark-grayish-blue" />
                <div className="leading-10">
                  <div className="text-2xl hover:text-Soft-orange cursor-pointer">
                    The Downsides of AI Artistry
                  </div>
                  <div className="text-[16px] text-Grayish-blue">
                    What are the possible adverse effects of on-demand AI image
                    generation?
                  </div>
                </div>
                <hr className="text-Dark-grayish-blue" />
                <div className="leading-10">
                  <div className="text-2xl hover:text-Soft-orange cursor-pointer">
                    Is VC Funding Drying Up?
                  </div>
                  <div className="text-[16px] text-Grayish-blue">
                    Private funding by VC firms is down 50% YOY. We take a look
                    at what that means.
                  </div>
                </div>
              </div>
            </aside>
          </div>
          <div className="flex flex-col w-full gap-10 px-25 mt-10">
            <div className="flex justify-center items-center gap-5">
              <img src={Img1} alt="" width={100} />
              <div className="w-80">
                <div className="text-xl text-Soft-red font-bold font-inter-B">
                  01
                </div>
                <div className="text-xl font-bold font-inter-B hover:text-Soft-red cursor-pointer ">
                  Reviving Retro PCs
                </div>
                <div className="text-lg w-62">
                  What happens when old PCs are given modern upgrades?
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center gap-5">
              <img src={Img2} alt="" width={100} />
              <div className="w-80">
                <div className="text-xl text-Soft-red font-bold font-inter-B">
                  02
                </div>
                <div className="text-xl font-bold font-inter-B hover:text-Soft-red cursor-pointer ">
                  Top 10 Laptops of 2022
                </div>
                <div className="text-lg w-62">
                  Our best picks for various needs and budgets.
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center gap-5">
              <img src={Img} alt="" width={100} />
              <div className="w-80">
                <div className="text-xl text-Soft-red font-bold font-inter-B">
                  03
                </div>
                <div className="text-xl font-bold font-inter-B hover:text-Soft-red cursor-pointer ">
                  The Growth of Gaming
                </div>
                <div className="text-lg w-62">
                  How the pandemic has sparked fresh opportunities.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="">
      <DesktopLayout />
      <MobileLayout />
    </div>
  );
}

export default News;
