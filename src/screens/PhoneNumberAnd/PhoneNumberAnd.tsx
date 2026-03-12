import { useState } from "react";

const benefits = [
  { id: 1, text: "No interest on your first loan for 3 months" },
  { id: 2, text: "Business loans without ceiling" },
  { id: 3, text: "Free POS terminal" },
  {
    id: 4,
    text: "Founding rate from 2% per month. Stays fixed even as market rates move",
  },
  { id: 5, text: "0% fee business transfers — 50 monthly" },
  {
    id: 6,
    text: "Free Invoicing, payroll, expense tracking and payment links",
  },
  { id: 7, text: "Rewards for being an early access member" },
];

export const PhoneNumberAnd = (): JSX.Element => {
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <div
      className="relative w-[360px] h-[800px] bg-[#040c24] overflow-hidden"
      data-model-id="417:7919"
    >
      <div className="flex flex-col w-full items-end pt-0 pb-6 px-5 absolute top-40 left-0 rounded-3xl">
        <div className="flex-col items-start pt-2 pb-9 px-0 self-stretch w-full flex relative flex-[0_0_auto]">
          <div className="relative self-stretch mt-[-1.00px] font-header-1 font-[number:var(--header-1-font-weight)] text-[#ffffff] text-[length:var(--header-1-font-size)] tracking-[var(--header-1-letter-spacing)] leading-[var(--header-1-line-height)] [font-style:var(--header-1-font-style)]">
            Early access
          </div>

          <div className="h-5 relative self-stretch w-full" />

          <div className="flex flex-col items-start gap-2.5 pl-0 pr-60 py-0 relative self-stretch w-full flex-[0_0_auto] bg-deepcloudyblue-100 rounded-[30px]">
            <div className="relative self-stretch w-full h-1 bg-[#ffffff] rounded-[30px]" />
          </div>
        </div>

        <div className="w-80 items-center justify-around gap-[146px] px-0.5 py-0 flex relative flex-[0_0_auto]">
          <div className="relative flex-1 mt-[-1.00px] font-header-3 font-[number:var(--header-3-font-weight)] text-[#ffffff] text-[length:var(--header-3-font-size)] tracking-[var(--header-3-letter-spacing)] leading-[var(--header-3-line-height)] [font-style:var(--header-3-font-style)]">
            Phone number
          </div>
        </div>

        <div className="relative self-stretch w-full h-3" />

        <div className="flex flex-col items-start gap-1 px-0 py-2 relative self-stretch w-full flex-[0_0_auto]">
          <label
            htmlFor="phone-input"
            className="flex h-[52px] items-center px-4 py-0 relative self-stretch w-full bg-deepcloudyblue-100 rounded-[14px] cursor-text"
          >
            <div className="inline-flex items-center justify-center gap-2.5 pl-2 pr-1 py-0 relative flex-[0_0_auto]">
              <span className="relative w-fit mt-[-1.00px] font-body-medium font-[number:var(--body-medium-font-weight)] text-[#ffffff] text-[length:var(--body-medium-font-size)] tracking-[var(--body-medium-letter-spacing)] leading-[var(--body-medium-line-height)] whitespace-nowrap [font-style:var(--body-medium-font-style)]">
                +234
              </span>
            </div>

            <div className="inline-flex items-center gap-2.5 relative flex-1">
              <input
                id="phone-input"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="000 0000 000"
                className="relative w-full mt-[-1.00px] font-body-medium font-[number:var(--body-medium-font-weight)] text-[#ffffff] placeholder:text-gray-70 text-[length:var(--body-medium-font-size)] tracking-[var(--body-medium-letter-spacing)] leading-[var(--body-medium-line-height)] whitespace-nowrap [font-style:var(--body-medium-font-style)] bg-transparent border-none outline-none"
              />
            </div>
          </label>
        </div>

        <div className="h-6 relative self-stretch w-full" />

        <div className="w-80 items-center justify-around gap-[146px] px-0.5 py-0 flex relative flex-[0_0_auto]">
          <div className="relative flex-1 mt-[-1.00px] font-header-3 font-[number:var(--header-3-font-weight)] text-[#ffffff] text-[length:var(--header-3-font-size)] tracking-[var(--header-3-letter-spacing)] leading-[var(--header-3-line-height)] [font-style:var(--header-3-font-style)]">
            Benefits you&apos;ll get
          </div>
        </div>

        <div className="h-2 relative self-stretch w-full" />

        {benefits.map((benefit) => (
          <div
            key={benefit.id}
            className="flex items-center gap-3 pl-0.5 pr-0 py-3 relative self-stretch w-full flex-[0_0_auto] rounded-[18px]"
          >
            <div className="flex flex-col items-start justify-center gap-0.5 relative flex-1 grow">
              <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                <p className="relative flex-1 mt-[-1.00px] font-body-medium font-[number:var(--body-medium-font-weight)] text-[#ffffff] text-[length:var(--body-medium-font-size)] tracking-[var(--body-medium-letter-spacing)] leading-[var(--body-medium-line-height)] [font-style:var(--body-medium-font-style)]">
                  {benefit.text}
                </p>
              </div>
            </div>

            <div className="inline-flex items-start relative flex-[0_0_auto]">
              <div className="relative w-8 h-8 bg-deepcloudyblue-100 rounded-[10px]" />
            </div>
          </div>
        ))}
      </div>

      <header className="flex w-full h-16 items-center justify-between pl-5 pr-1 py-3 absolute top-24 left-0 bg-transparent">
        <div className="relative w-28 h-7">
          <img
            className="absolute w-[73.68%] h-[92.14%] top-[7.86%] left-[26.32%]"
            alt="Group"
            src="https://c.animaapp.com/JaAb7dcj/img/group@2x.png"
          />

          <img
            className="absolute w-[73.55%] h-[51.94%] top-[48.06%] left-[26.45%]"
            alt="Group"
            src="https://c.animaapp.com/JaAb7dcj/img/group-1@2x.png"
          />

          <img
            className="absolute w-full h-[92.86%] top-[7.14%] left-0"
            alt="Group"
            src="https://c.animaapp.com/JaAb7dcj/img/group-2@2x.png"
          />
        </div>

        <button
          type="button"
          className="inline-flex h-10 items-center justify-center gap-1 pt-[var(--collection-1-x)] pb-[var(--collection-1-x)] px-4 relative flex-[0_0_auto] rounded-xl backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)]"
        >
          <div className="inline-flex items-center justify-center gap-2.5 pt-0 pb-0.5 px-0 relative flex-[0_0_auto]">
            <span className="relative w-fit mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-[#ffffff] text-[length:var(--body-bold-font-size)] text-center tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] whitespace-nowrap [font-style:var(--body-bold-font-style)]">
              Log in
            </span>
          </div>
        </button>
      </header>

      <div className="flex flex-col w-full items-start px-5 py-4 absolute left-0 bottom-0 bg-deepblue-140 rounded-[24px_24px_0px_0px]">
        <button
          type="button"
          className="flex h-[52px] items-center justify-center gap-1 px-5 py-2 relative self-stretch w-full bg-[#ffffff] rounded-[14px] backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)]"
        >
          <div className="inline-flex items-center justify-center gap-2.5 pt-0 pb-0.5 px-0 relative flex-[0_0_auto]">
            <span className="relative w-fit mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-[#000000] text-[length:var(--body-bold-font-size)] text-center tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] whitespace-nowrap [font-style:var(--body-bold-font-style)]">
              Reserve place
            </span>
          </div>
        </button>

        <div className="relative self-stretch w-full h-3" />

        <p className="relative self-stretch [font-family:'PP_Neue_Montreal-Medium',Helvetica] font-medium text-gray-70 text-sm text-center tracking-[0] leading-[18px]">
          <span className="[font-family:'PP_Neue_Montreal-Medium',Helvetica] font-medium text-[#979ca6] text-sm tracking-[0] leading-[18px]">
            By continuing you agree to our{" "}
          </span>

          <a
            href="#"
            className="underline text-[#979ca6] [font-family:'PP_Neue_Montreal-Medium',Helvetica] font-medium text-sm tracking-[0] leading-[18px]"
          >
            Terms and Conditions
          </a>

          <span className="[font-family:'PP_Neue_Montreal-Medium',Helvetica] font-medium text-[#979ca6] text-sm tracking-[0] leading-[18px]">
            {" "}
            and{" "}
          </span>

          <a
            href="#"
            className="underline font-caption-m-medium-link [font-style:var(--caption-m-medium-link-font-style)] font-[number:var(--caption-m-medium-link-font-weight)] tracking-[var(--caption-m-medium-link-letter-spacing)] leading-[var(--caption-m-medium-link-line-height)] text-[length:var(--caption-m-medium-link-font-size)] text-[#979ca6]"
          >
            Privacy Policy
          </a>
        </p>
      </div>

      <div className="fixed w-full top-0 left-0 h-24 bg-white shadow-[0px_1px_4px_#00000033]">
        <div className="absolute w-full h-full top-0 left-0 bg-white" />

        <img
          className="absolute top-[59px] left-3 w-[21px] h-[22px]"
          alt="Home"
          src="https://c.animaapp.com/JaAb7dcj/img/home.svg"
        />

        <div className="absolute top-[52px] left-[45px] w-[228px] h-9 flex items-center bg-androidchromeaddress-field-background-light rounded-[18px] overflow-hidden">
          <div className="inline-flex h-[13px] ml-[13px] w-[186px] relative items-start gap-2.5">
            <img
              className="relative w-2.5 h-[13px]"
              alt="Vector"
              src="https://c.animaapp.com/JaAb7dcj/img/vector.svg"
            />

            <div className="relative flex items-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-[13px] whitespace-nowrap">
              renmoney/business.com
            </div>
          </div>
        </div>

        <img
          className="absolute w-[20.28%] top-[calc(50.00%_+_11px)] left-[79.72%] h-[22px]"
          alt="Chrome tabs"
          src="https://c.animaapp.com/JaAb7dcj/img/chrome-tabs.svg"
        />

        <img
          className="absolute top-[58px] left-[323px] w-6 h-6"
          alt="More"
          src="https://c.animaapp.com/JaAb7dcj/img/more.svg"
        />

        <div className="absolute top-4 left-0 w-[360px] h-6 flex">
          <div className="mt-1 w-[42px] ml-3.5 flex opacity-90">
            <div className="flex items-end w-10 h-4 [font-family:'Product_Sans-Regular',Helvetica] font-normal text-androidtext-secondary text-[13px] tracking-[0] leading-[normal]">
              10:00
            </div>
          </div>

          <img
            className="ml-[242px] mt-[5px] w-3.5 h-3.5"
            alt="Signal cellular"
            src="https://c.animaapp.com/JaAb7dcj/img/signal-cellular.svg"
          />

          <img
            className="ml-1 mt-[5px] w-3.5 h-3.5"
            alt="Signal wifi"
            src="https://c.animaapp.com/JaAb7dcj/img/signal-wifi.svg"
          />

          <img
            className="mt-[5px] w-3.5 h-3.5 ml-0.5"
            alt="Battery full"
            src="https://c.animaapp.com/JaAb7dcj/img/battery-full.svg"
          />
        </div>
      </div>
    </div>
  );
};
