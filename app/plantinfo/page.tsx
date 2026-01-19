import { ArrowBigRightDash } from "lucide-react";
import Link from "next/link";

export default function plantinfo(){
   return(
    <>
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="/videos/plant3.mp4" type="video/mp4"/>
      </video>
      <div className="mt-40 mr-80 flex  flex-col items-center gap-10">
        <div className="w-200 h-32 p-6 flex flex-row justify-between backdrop-blur-sm bg-transparent rounded-lg border border-white/20 shadow-xl transform transition-all duration-300 ease-out hover:scale-105 ">
         <img/>
         <div>
            <h1 className="text-xl font-semibold
                 transition-transform duration-300
                 hover:scale-110" >Cullinary</h1>
            <span className="mb-5">Herbs</span>
            <Link href="/plantinfo/cullinaryherb">
              <ArrowBigRightDash/>
            </Link>
         </div>
        </div>
        <div className=" w-200 h-32 p-6 flex flex-row justify-between backdrop-blur-sm bg-transparent rounded-lg border boreder-white/20 shadow-xl transform transition-all duration-300 ease-out hover:scale-105 ">
         <img/>
         <div>
            <h1 className="text-xl font-semibold
                 transition-transform duration-300
                 hover:scale-110">Medicinal</h1>
            <span className="mb-5">Herbs</span>
            <Link href="/plantinfo/medicinalherb">
              <ArrowBigRightDash/>
            </Link>
         </div>         
        </div>
        <div className=" w-200 h-32 p-6 flex flex-row justify-between backdrop-blur-sm bg-transparent rounded-lg border border-white/20 shadow-xl transform transition-all duration-300 ease-out hover:scale-105 ">
         <img/>
         <div className="flex flex-col">
            <h1 className="text-xl font-semibold
                 transition-transform duration-300
                 hover:scale-110">Aromatic</h1>
            <span className="">Herbs</span>
            <Link href="/plantinfo/aromaticherb">
              <ArrowBigRightDash/>
            </Link>
         </div>
        </div>
      </div>
    </>
   );
}