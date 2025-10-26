"use client";

import { useState, useEffect, useRef } from "react";

export default function FitnessCalculator() {
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState(56.5);
  const [height, setHeight] = useState(175);
  const [dob, setDob] = useState({ day: "", month: "", year: "" });
  const [bmiResult, setBmiResult] = useState<string | null>(null);
  const [bmiCategory, setBmiCategory] = useState<{ text: string; color: string } | null>(null);
  const [showResult, setShowResult] = useState(false);

  const wTrackRef = useRef<HTMLDivElement>(null);
  const hTrackRef = useRef<HTMLDivElement>(null);
  const wSpaceRef = useRef<HTMLDivElement>(null);
  const hSpaceRef = useRef<HTMLDivElement>(null);

  const calculateBMIValue = (weight: number, height: number) => {
    const bmi = weight / (height / 100) ** 2;
    return bmi.toFixed(1);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { text: "Underweight", color: "#EB624C" };
    if (bmi >= 18.5 && bmi < 25) return { text: "Normal", color: "#8EE98E" };
    if (bmi >= 25 && bmi < 30) return { text: "Overweight", color: "#F6C44C" };
    return { text: "Obese", color: "#F45C74" };
  };

  const handleCalculateBMI = () => {
    const bmi = parseFloat(calculateBMIValue(weight, height));
    setBmiResult(bmi.toFixed(1));
    setBmiCategory(getBMICategory(bmi));
    setShowResult(true);
  };

  const handleRecalculate = () => {
    setBmiResult(null);
    setBmiCategory(null);
    setShowResult(false);
  };

  useEffect(() => {
    const buildWeightDial = () => {
      if (!wTrackRef.current || !wSpaceRef.current) return;

      const track = wTrackRef.current;
      const space = wSpaceRef.current;
      const max = 200;
      const pxPerUnit = 40;
      const pad = track.clientWidth / 2;
      const length = max * pxPerUnit;

      space.style.width = length + pad * 2 + "px";
      space.style.height = "100%";

      space.innerHTML = "";

      for (let v = 0; v <= max; v += 0.1) {
        const pos = pad + v * pxPerUnit;
        const isMajor = Math.abs(v % 1) < 1e-9;
        const isMedium = !isMajor && Math.abs(v % 0.5) < 1e-9;

        const tick = document.createElement("div");
        tick.className = `absolute bottom-3 w-[2px] ${
          isMajor
            ? "h-12 bg-[#C6FF00]"
            : isMedium
            ? "h-4 bg-[#2F333B]"
            : "h-4 bg-[#2F333B]"
        }`;
        tick.style.left = pos + "px";
        space.appendChild(tick);

        if (isMajor && v % 10 === 0) {
          const label = document.createElement("div");
          label.className = "absolute text-xs font-bold text-[#E9EEF6]";
          label.style.left = pos + "px";
          label.style.top = "54px";
          label.style.transform = "translateX(-50%)";
          label.textContent = v.toString();
          space.appendChild(label);
        }
      }

      const scrollHandler = () => {
        const v = Math.max(0, Math.min(max, track.scrollLeft / pxPerUnit));
        setWeight(Math.round(v * 10) / 10);
      };

      track.addEventListener("scroll", scrollHandler);
      track.scrollLeft = weight * pxPerUnit;

      return () => track.removeEventListener("scroll", scrollHandler);
    };

    const buildHeightDial = () => {
      if (!hTrackRef.current || !hSpaceRef.current) return;

      const track = hTrackRef.current;
      const space = hSpaceRef.current;
      const max = 230;
      const pxPerUnit = 7;
      const pad = track.clientHeight / 2;
      const length = max * pxPerUnit;

      space.style.height = length + pad * 2 + "px";
      space.style.width = "100%";

      space.innerHTML = "";

      for (let v = 0; v <= max; v += 1) {
        const pos = pad + v * pxPerUnit;
        const isMajor = v % 10 === 0;
        const isMedium = !isMajor && v % 5 === 0;

        const tick = document.createElement("div");
        tick.className = `absolute left-[18px] h-[2px] ${
          isMajor
            ? "w-11 bg-[#C6FF00]"
            : isMedium
            ? "w-4 bg-[#2F333B]"
            : "w-4 bg-[#2F333B]"
        }`;
        tick.style.top = pos + "px";
        space.appendChild(tick);

        if (isMajor) {
          const label = document.createElement("div");
          label.className = "absolute text-xs font-bold text-[#E9EEF6]";
          label.style.left = "82px";
          label.style.top = pos + "px";
          label.style.transform = "translateY(-50%)";
          label.textContent = (max - v).toString();
          space.appendChild(label);
        }
      }

      const scrollHandler = () => {
        const v = Math.max(
          0,
          Math.min(max, (length - track.scrollTop) / pxPerUnit)
        );
        setHeight(Math.round(v));
      };

      track.addEventListener("scroll", scrollHandler);
      track.scrollTop = length - height * pxPerUnit;

      return () => track.removeEventListener("scroll", scrollHandler);
    };

    const cleanup1 = buildWeightDial();
    const cleanup2 = buildHeightDial();

    return () => {
      cleanup1?.();
      cleanup2?.();
    };
  }, []);

  useEffect(() => {
    if (wTrackRef.current) {
      wTrackRef.current.scrollLeft = weight * 40;
    }
  }, [weight]);

  useEffect(() => {
    if (hTrackRef.current) {
      const max = 230;
      const pxPerUnit = 7;
      hTrackRef.current.scrollTop = (max - height) * pxPerUnit;
    }
  }, [height]);

  return (
    <section className=" bg-[#1F1F1F] min-h-[200px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center mb-2 uppercase tracking-wider">
          WANT TO CHECK YOUR <span className="text-[#C6FF00]">FITNESS</span>{" "}
          LEVEL ?
        </h2>
        <p className="text-center text-[#E0E6F0] font-bold text-sm sm:text-base mb-8">
          Try our BMI calculator
        </p>

        <div className="flex flex-col lg:flex-row gap-8 pb-10 p-5">
          {/* Left Grid */}
          <div className="relative flex-1 bg-[#1F1F1F] rounded-lg p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {/* Gender Cell - Top Left */}
              <div className="flex flex-col items-center sm:items-start">
                <h4 className="text-[#E4EAF3] text-lg sm:text-xl font-extrabold mb-3">
                  Gender
                </h4>
                <div className="flex gap-4 mb-5">
                  <button
                    onClick={() => setGender("male")}
                    className={`w-12 h-10 sm:w-14 sm:h-12 rounded-lg border transition-all flex items-center justify-center ${
                      gender === "male"
                        ? "bg-[#C6FF00] text-[#161616] border-[#1f1f1f] shadow-[0_10px_26px_rgba(198,255,0,.22)]"
                        : "bg-transparent text-[#EDEFF4] border-[#2F333B]"
                    }`}
                  >
                    <img
                      src="male-gender.png"
                      width="18"
                      height="18"
                    ></img>
                  </button>
                  <button
                    onClick={() => setGender("female")}
                    className={`w-12 h-10 sm:w-14 sm:h-12 rounded-lg border transition-all flex items-center justify-center ${
                      gender === "female"
                        ? "bg-[#C6FF00] text-[#161616] border-[#1f1f1f] shadow-[0_10px_26px_rgba(198,255,0,.22)]"
                        : "bg-transparent text-[#EDEFF4] border-[#2F333B]"
                    }`}
                  >
                    <img
                      src="femenine.png"
                      width="18"
                      height="18"
                    ></img>
                  </button>
                </div>
              </div>

              {/* DOB Cell - Top Right */}
              <div className="flex flex-col items-center sm:items-start">
                <h4 className="text-[#E4EAF3] text-lg sm:text-xl font-extrabold mb-3">
                  Date of Birth
                </h4>
                <div className="flex gap-2 sm:gap-4 mb-6">
                  <input
                    type="text"
                    placeholder="DD"
                    maxLength={2}
                    value={dob.day}
                    onChange={(e) => setDob({ ...dob, day: e.target.value })}
                    className="w-12 h-8 sm:w-[54px] sm:h-9 bg-[#24272B] rounded-md text-[#E7EDF7] text-center font-extrabold tracking-wider outline-none placeholder:text-[#8791A1] focus:border-[#C6FF00] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="MM"
                    maxLength={2}
                    value={dob.month}
                    onChange={(e) => setDob({ ...dob, month: e.target.value })}
                    className="w-12 h-8 sm:w-[54px] sm:h-9 bg-[#24272B] rounded-md text-[#E7EDF7] text-center font-extrabold tracking-wider outline-none placeholder:text-[#8791A1] focus:border-[#C6FF00] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="YYYY"
                    maxLength={4}
                    value={dob.year}
                    onChange={(e) => setDob({ ...dob, year: e.target.value })}
                    className="w-16 h-8 sm:w-[70px] sm:h-9 bg-[#24272B] rounded-md text-[#E7EDF7] text-center font-extrabold tracking-wider outline-none placeholder:text-[#8791A1] focus:border-[#C6FF00] text-sm"
                  />
                </div>
              </div>

              {/* Weight Cell - Bottom Left */}
              <div className="flex flex-col items-center sm:items-start">
                <div className="text-[#E3E9F4] font-extrabold text-lg sm:text-xl mb-2">
                  Weight
                </div>
                <div className="flex items-baseline gap-2 sm:gap-[12px]">
                  <span className="text-2xl sm:text-[28px] font-black text-white">
                    {weight}
                  </span>
                  <span className="text-xs sm:text-sm text-[#B9C3D3]">Kg</span>
                </div>
                <div className="relative mt-2 w-full max-w-[190px]">
                  <div className="flex justify-center">
                    <div
                      ref={wTrackRef}
                      className="relative bg-[#1f1f1f] w-[190px] h-[90px] overflow-auto scrollbar-none"
                      style={{
                        scrollbarWidth: "none",
                        WebkitOverflowScrolling: "touch",
                      }}
                    >
                      <div ref={wSpaceRef} className="relative" />
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 top-2 w-0 h-0 border-l-[7px] border-r-[7px] border-t-[15px] border-l-transparent border-r-transparent border-t-[#C6FF00]" />
                  </div>
                  <div className="flex justify-between text-xs text-[#A4ADBC] w-[180px] px-4 mx-auto">
                    <span>{Math.floor(weight)}</span>
                    <span>{Math.ceil(weight)}</span>
                  </div>
                </div>
              </div>

              {/* Height Cell - Bottom Right */}
              <div className="flex flex-col items-center sm:items-start">
                <div className="text-[#E3E9F4] font-extrabold text-lg sm:text-xl mb-2">Height</div>
                <div className="flex items-baseline gap-2 sm:gap-6">
                  <span className="text-2xl sm:text-[28px] font-black text-white">
                    {height}
                  </span>
                  <span className="text-xs sm:text-sm text-[#B9C3D3]">cm</span>
                </div>
                <div className="relative mt-1 w-full max-w-[110px]">
                  <div className="flex justify-center">
                    <div
                      ref={hTrackRef}
                      className="relative bg-[#1f1f1f] w-[110px] h-[120px] overflow-auto scrollbar-none"
                      style={{
                        scrollbarWidth: "none",
                        WebkitOverflowScrolling: "touch",
                      }}
                    >
                      <div ref={hSpaceRef} className="relative" />
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-0 w-0 h-0 border-t-[7px] border-b-[7px] border-l-[15px] border-t-transparent border-b-transparent border-l-[#C6FF00] mr-5" />
                  </div>
                  <div className="absolute -left-5 top-0 text-xs text-[#828CA0] flex flex-col justify-between h-[120px]">
                    <span className=" ">{Math.floor(height)}</span>
                    <span className="">{Math.ceil(height)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Results Panel */}
          <div className="relative flex-1 bg-[#1F1F1F] rounded-lg p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center text-center">
            {!showResult ? (
              <button
                onClick={handleCalculateBMI}
                className="bg-[#C6FF00] text-[#161616] rounded-lg px-6 py-3 sm:px-7 sm:py-[14px] font-black cursor-pointer shadow-[0_18px_46px_rgba(198,255,0,.28)] text-sm sm:text-base"
              >
                Calculate BMI
              </button>
            ) : (
              <>
                <div className="text-base sm:text-xl text-[#D2D8E4] mb-2">
                  You are
                </div>
                <div
                  className="text-xl sm:text-[22px] font-black mb-4"
                  style={{ color: bmiCategory?.color }}
                >
                  {bmiCategory?.text}
                </div>
                <div className="flex flex-col items-center gap-2 sm:gap-4 mb-6">
                  <div
                    className="text-xl sm:text-[22px] font-black"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Your BMI is
                  </div>
                  <div
                    className="text-6xl sm:text-[94px] leading-[0.8] font-black"
                    style={{
                      color: bmiCategory?.color,
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  >
                    {bmiResult}
                  </div>
                </div>
                <a className="text-[#D7DEE9] text-xs sm:text-sm underline underline-offset-[3px] cursor-pointer mb-6">
                  Click here to view how to achieve a healthy BMI
                </a>
                <div>
                  <button
                    onClick={handleRecalculate}
                    className="bg-[#C6FF00] text-[#161616] rounded-lg px-6 py-3 sm:px-7 sm:py-[14px] font-black cursor-pointer shadow-[0_18px_46px_rgba(198,255,0,.28)] text-sm sm:text-base"
                  >
                    Recalculate
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
