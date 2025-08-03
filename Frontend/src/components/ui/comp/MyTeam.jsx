// // import * as React from "react";

// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";

// export function MyTeam({ data }) {
//   return (

//     <Carousel
//       opts={{
//         align: "start",
//       }}
//       className="w-full max-w-sm"
//     >
//       <CarouselContent>
//         {data?.map((item, index) => (
//           <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
//             <div className="p-1">
//               <Card>
//                 <CardContent className="flex aspect-square items-center justify-center p-6">
//                   <CardContent className=" p-5">
//                     <div className="flex justify-center items-center flex-col ">
//                       <span className="text-2xl text-blue-500 font-semibold">
//                         {item?.image}
//                       </span>
//                       <span className="text-2xl ">{item?.Name}</span>
//                       <span className="opacity-50 ">{item?.Description}</span>
//                     </div>
//                   </CardContent>
//                 </CardContent>
//               </Card>{" "}
//             </div>
//           </CarouselItem>
//         ))}
//       </CarouselContent>
//       <CarouselPrevious />
//       <CarouselNext />
//     </Carousel>
//   );
// }

// export default MyTeam;

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function MyTeam({ data }) {
  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-center text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          My Team
        </h1>
      </div>
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full max-w-6xl mx-auto"
      >
        <CarouselContent className="-ml-4">
          {data?.map((item, index) => (
            <CarouselItem
              key={index}
              className="pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <Card className="h-full">
                <CardContent className="flex flex-col items-start p-6 h-full">
                  <div className="text-4xl text-blue-600 font-semibold mb-4">
                    {item?.image}
                  </div>
                  {/* Name styled */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-1 hover:text-blue-600 transition-colors duration-200">
                    {item?.Name}
                  </h3>
                  {/* Description styled */}
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item?.Description}
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}

export default MyTeam;
