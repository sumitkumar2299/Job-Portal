import React, { useState } from "react";
import Layout from "@/components/ui/comp/Layout";

import { Label } from "@/components/ui/label";
import { categoryFilter,cityFilter } from "@/components/Data/data";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

function Jobs() {
  const [categoryData,setCategoryData] = useState(categoryFilter)
  return (
    <>
      <Layout>
        <section className="min-h-[90vh] py-16 px-10">
          <div className="grid grid-cols-5">
            <div className="col-span-1 ">
              <h1>Filters by category</h1>
              <div>
                 <RadioGroup defaultValue="comfortable">
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="all" id="r1" />
                    <Label htmlFor="r1">All</Label>
                  </div>
                  {categoryData.map((data)=><div key={data} className="flex items-center gap-3">
                    <RadioGroupItem value={data} id="r1" />
                    <Label htmlFor="r1">{data}</Label>
                  </div>)}
                </RadioGroup>
              </div>
            </div>
            <div className="col-span-4 bg-blue-500">
              <h1>jobs</h1>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}

export default Jobs;
