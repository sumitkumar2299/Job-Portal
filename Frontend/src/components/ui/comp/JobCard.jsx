import React from "react";
import { Link } from "react-router-dom";
import {FaRegMoneyBillAlt} from 'react-icons/fa'
import { Button } from "../button";
import {CiHeart} from 'react-icons/ci'

function JobCard() {

    const user = false
  return (
    <div>
      <div className="shadow p-4 relative">
        <div className="flex justify-center items-center flex-col">
          <img
            className="w-24 h-24 rounded-full"
            src="data:image/jpeg;base64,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"
            alt=""
          />
        </div>
        <div className="flex justify-center flex-col text-center gap-1 ">
            <h1 className="text-[#83c0e9]">
                <Link to= {`/jobdetails/:id`}>Python Developer</Link>
            </h1>
            <p>
                <Link to= {`/jobdetails/:id`}>Google</Link>
            </p>

            <p className="flex justify-center items-center gap-3">
                <span><FaRegMoneyBillAlt/></span>
                <span>10-20</span>
            </p>
            
        </div>

        <div className="flex justify-between items-center">
            <Button variant="secondary"><Link to={`/jobdetails/:id`}>Details</Link></Button>
            {user?<Button>Apply</Button>
            :
            <Button>Login to apply</Button>}
        </div>

        <div>
            <p className="absolute top-4 right-4 overflow-hidden">
                <CiHeart className="" fontSize={30}/>
            </p>

        <p className="absolute top-4 left-4 overflow-hidden">
            <span className="inline-flex items-center rounded-md bg-green-200 px-2 py-1 text-xs font-medium text-gray-600
            ring-1 ring-inset ring-gray-500/10">
                Full Time
            </span>
        </p>

        </div>
      </div>
    </div>
  );
}

export default JobCard;
