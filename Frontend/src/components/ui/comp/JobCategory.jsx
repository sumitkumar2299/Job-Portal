import React from "react";

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

function JobCategory({data}) {
  
  return (
    <div className="px-10">
      <div className="flex justify-center">
         <h1 className="text-3xl font-bold py-5">Job Categories</h1>
      </div>
     
        <Carousel
      opts={{
        align: "start",
      }}
      className="w-full "
    >
      <CarouselContent>
        {data?.map((item, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className=" p-5">
                   <div className="flex justify-center items-center flex-col ">
                  <span className="text-2xl text-blue-500 font-semibold">{item?.logo}</span>
                  <span className="text-2xl ">{item?.categoryName}</span>
                  <span className="opacity-50 ">{item?.jobs}</span>
                   </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
    </div>
  );
}

export default JobCategory;
