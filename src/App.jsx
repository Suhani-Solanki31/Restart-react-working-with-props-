import React from "react";
import Card from "./Component/Card";

const App = () => {
  const techJobs = [
    {
      company: "Amazon",
      img: "https://images.unsplash.com/photo-1581091012184-5c77f2e8e6bc",
      position: "Software Engineer",
      price: "$55/h",
    },
    {
      company: "Google",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      position: "Machine Learning Engineer",
      price: "$80/h",
    },
    {
      company: "Microsoft",
      img: "https://images.unsplash.com/photo-1551292831-023188e78222",
      position: "Cloud Engineer",
      price: "$70/h",
    },
    {
      company: "Apple",
      img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
      position: "iOS Developer",
      price: "$60/h",
    },
    {
      company: "Meta",
      img: "https://images.unsplash.com/photo-1557862921-37829c790f19",
      position: "AI Engineer",
      price: "$75/h",
    },
    {
      company: "Tesla",
      img: "https://images.unsplash.com/photo-1521791055366-0d553872125f",
      position: "Autonomous Systems Engineer",
      price: "$65/h",
    },
    {
      company: "Netflix",
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
      position: "Backend Engineer",
      price: "$68/h",
    },
    {
      company: "NVIDIA",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
      position: "Deep Learning Engineer",
      price: "$90/h",
    },
    {
      company: "IBM",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
      position: "Data Scientist",
      price: "$50/h",
    },
    {
      company: "Oracle",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      position: "Database Administrator",
      price: "$45/h",
    },
  ];

  return (
    <div className="bg-black min-h-screen flex flex-wrap gap-10 items-start p-8">
      {techJobs.map((elem, idx) => {
        return (
          <Card
            key={idx}
            company={elem.company}
            img={elem.img}
            position={elem.position}
            price={elem.price}
          />
        );
      })}
    </div>
  );
};

export default App;
