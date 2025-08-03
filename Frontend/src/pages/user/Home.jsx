import Hero from "@/components/ui/comp/Hero";
import JobCategory from "@/components/ui/comp/JobCategory";
import Layout from "@/components/ui/comp/Layout";
import JobCard from "@/components/ui/comp/JobCard";
import React from "react";
import { IoCodeSlashOutline } from "react-icons/io5";
import Newsletter from "@/components/ui/comp/Newsletter";
import MyTeam from "@/components/ui/comp/MyTeam";

function Home() {
  const categoryCard = [
    {
      logo: <IoCodeSlashOutline />,
      categoryName: "medical",
      jobs: "20 jobs",
    },
    {
      logo: <IoCodeSlashOutline />,
      categoryName: "development",
      jobs: "20 jobs",
    },
    {
      logo: <IoCodeSlashOutline />,
      categoryName: "devops",
      jobs: "20 jobs",
    },
    {
      logo: <IoCodeSlashOutline />,
      categoryName: "machine learning ",
      jobs: "20 jobs",
    },
    {
      logo: <IoCodeSlashOutline />,
      categoryName: "deep learning ",
      jobs: "20 jobs",
    },
    {
      logo: <IoCodeSlashOutline />,
      categoryName: "data science",
      jobs: "20 jobs",
    },
  ];

  const Team = [
    {
      image:
      <img src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"/>,
      Name: "Rahul",
      Description: "technical expert",
    },
    {
      image:
      <img src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"/>,
      Name: "Raushan",
      Description: "technical expert",
    },
    {
      image:
      <img src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"/>,
      Name: "Satyam",
      Description: "technical expert",
    },
    {
      image:
      <img src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"/>,
      Name: "Arun",
      Description: "technical expert",
    },
    {
      image:
      <img src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"/>,
      Name: "Rohit",
      Description: "technical expert",
    },
    {
      image:
      <img src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"/>,
      Name: "Abhishek",
      Description: "technical expert",
    }
  
  ];
  return (
    <>
      <Layout>
        <section className="py-16">
          <Hero />
        </section>
        <section className="py-16 w-full px-10">
          <JobCategory data={categoryCard} />
        </section>

        <section className="py-16 w-full px-10">
          <h1 className="text-3xl font-bold mb-4 text-center">Recent Job</h1>
          <div className="grid lg:grid-cols-3 md:grid-cols-2  grid-cols-1 gap-5">
            {[1, 2, 3, 4, 5].map((index) => (
              <JobCard key={index} />
            ))}
            <JobCard />
          </div>
        </section>
        <section>
          <MyTeam  data = {Team}/>
        </section>
        <section>
          <Newsletter />
        </section>
      </Layout>
    </>
  );
}

export default Home;
