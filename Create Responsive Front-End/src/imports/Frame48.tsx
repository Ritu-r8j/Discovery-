import imgMinilogos1 from "figma:asset/e729b1fa1ed5c77ac8c10aa8fab7e94eafc0d8e1.png";
import imgBotChocolate1 from "figma:asset/ddc1cfbe7ef1c80cfb11f8ca84100bc8d2fe984c.png";
import imgCoffie1 from "figma:asset/0f1537b661b54689903c50b36d5c1520a78d3dfe.png";

function Frame1() {
  return (
    <div className="relative bg-[#e4b78a] overflow-clip rounded-[30px] shadow-[0px_10px_20px_0px_rgba(50,27,11,0.75)] h-full flex flex-col p-[24px]">
      <div className="h-[111px] w-[82px] mx-auto mb-[20px] flex-shrink-0" data-name="minilogos 1">
        <div className="relative h-full overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[277.03%] left-0 max-w-none top-[-28.15%] w-[250%]" src={imgMinilogos1} />
        </div>
      </div>
      <div className="font-['Alata:Regular',sans-serif] text-[#602e0b] text-center flex-1 flex flex-col justify-start">
        <p className="mb-[8px]">1. Select Your Ingredients</p>
        <p className="mb-[8px]">Start by choosing the ingredients you already have at home.</p>
        <ul className="text-left pl-[20px]">
          <li className="list-disc ms-[calc(1.5*1*var(--list-marker-font-size,0))]">
            <span>Use the ingredient search bar or click on popular items.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative bg-[#e5b78b] overflow-clip rounded-[30px] shadow-[0px_10px_20px_0px_rgba(49,27,11,0.75)] h-full flex flex-col p-[24px]">
      <div className="h-[108px] w-[123px] mx-auto mb-[20px] flex-shrink-0" data-name="minilogos 2">
        <div className="relative h-full overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[301.47%] left-[-76.72%] max-w-none top-[-39.46%] w-[176.72%]" src={imgMinilogos1} />
        </div>
      </div>
      <div className="font-['Alata:Regular',sans-serif] text-[#602e0b] text-center flex-1 flex flex-col justify-start">
        <p className="mb-[8px]">2. Get Personalized Recipes</p>
        <p className="mb-[8px]">Once your ingredients are selected:</p>
        <ul className="list-disc text-left pl-[20px]">
          <li className="mb-0 ms-[calc(1.5*1*var(--list-marker-font-size,0))]">
            <span>{`Click the "Recommend Recipes" button.`}</span>
          </li>
          <li className="ms-[calc(1.5*1*var(--list-marker-font-size,0))]">
            <span>Our AI-powered engine will suggest recipes you can make right now.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative bg-[#e5b78b] overflow-clip rounded-[30px] shadow-[0px_10px_20px_0px_rgba(49,26,9,0.75)] h-full flex flex-col p-[24px]">
      <div className="h-[103px] w-[102px] mx-auto mb-[20px] flex-shrink-0" data-name="minilogos 1">
        <div className="relative h-full overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[298.54%] left-0 max-w-none top-[-139.08%] w-[200.98%]" src={imgMinilogos1} />
        </div>
      </div>
      <div className="font-['Alata:Regular',sans-serif] text-[#602e0b] text-center flex-1 flex flex-col justify-start">
        <p className="mb-[8px]">3. Explore Recipe Details</p>
        <p className="mb-[8px]">Click on a recommended dish to:</p>
        <ul className="list-disc text-left pl-[20px]">
          <li className="mb-0 ms-[calc(1.5*1*var(--list-marker-font-size,0))]">
            <span>View step-by-step cooking instructions</span>
          </li>
          <li className="ms-[calc(1.5*1*var(--list-marker-font-size,0))]">
            <span>See required ingredients (what you have vs. what you might need)</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative bg-[#e5b78b] overflow-clip rounded-[30px] shadow-[0px_10px_20px_0px_rgba(50,27,11,0.75)] h-full flex flex-col p-[24px]">
      <div className="h-[94px] w-[97px] mx-auto mb-[20px] flex-shrink-0" data-name="minilogos 1">
        <div className="relative h-full overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[331.76%] left-[-101.14%] max-w-none top-[-162.46%] w-[213.64%]" src={imgMinilogos1} />
        </div>
      </div>
      <div className="font-['Alata:Regular',sans-serif] text-[#602e0b] text-center flex-1 flex flex-col justify-start">
        <p className="mb-[8px]">4. Save or Share Your Favorites</p>
        <ul className="list-disc text-left pl-[20px]">
          <li className="mb-0 ms-[calc(1.5*1*var(--list-marker-font-size,0))]">
            <span>Create an account to save your favorite recipes.</span>
          </li>
          <li className="ms-[calc(1.5*1*var(--list-marker-font-size,0))]">
            <span>Use the share button to send recipes via WhatsApp, Email, or social media.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-[#a88672] overflow-hidden relative rounded-[30px] w-full h-full">
      <div className="max-w-[1920px] mx-auto h-full relative px-[4%] py-[3%]">
        {/* Title */}
        <div className="absolute left-[4%] top-[5%] z-10">
          <p className="[text-shadow:#997056_0px_10px_10px] font-['Asul:Regular',sans-serif] not-italic text-[#542315] text-[clamp(32px,3.5vw,60px)]">{` How to use`}</p>
        </div>

        {/* Coffee cups decoration - left side */}
        <div className="absolute flex items-center justify-center left-[2%] top-[18%] w-[180px] h-[200px] z-20">
          <div className="flex-none rotate-[323.969deg]">
            <div className="h-[160px] relative shadow-[0px_10px_30px_0px_#754d33] w-[106px]" data-name="coffie  1">
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCoffie1} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center left-[10%] top-[12%] w-[100px] h-[110px] z-20">
          <div className="flex-none rotate-[323.969deg]">
            <div className="h-[90px] relative shadow-[0px_10px_20px_0px_#916b54] w-[60px]" data-name="coffie  3">
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCoffie1} />
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center left-[6%] top-[14%] w-[120px] h-[140px] z-20">
          <div className="flex-none rotate-[21.653deg]">
            <div className="h-[120px] relative shadow-[0px_10px_30px_0px_#98735b] w-[80px]" data-name="coffie  2">
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCoffie1} />
            </div>
          </div>
        </div>

        {/* Cards grid */}
        <div className="absolute left-[4%] top-[20%] w-[46%] h-[72%]">
          <div className="grid grid-cols-2 gap-[20px] h-full">
            <Frame1 />
            <Frame2 />
            <Frame3 />
            <Frame4 />
          </div>
        </div>

        {/* Bot illustration - right side */}
        <div className="absolute right-[4%] top-[20%] w-[46%] h-[72%]" data-name="bot chocolate 1">
          <img alt="" className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-[30px] size-full shadow-[0px_10px_20px_0px_rgba(49,26,10,0.75)]" src={imgBotChocolate1} />
        </div>
      </div>
    </div>
  );
}