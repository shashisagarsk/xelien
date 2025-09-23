"use client"
import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { fadeIn } from "../utils/gsapAnimations"; // adjust path if needed

const Hero = () => {
  const imgRefs = useRef([]);
  const router = useRouter();

  useEffect(() => {
    imgRefs.current.forEach((img, index) => {
      if (img) {
        fadeIn(img, { duration: 1.2, delay: index * 0.3 }); // stagger effect
      }
    });
  }, []);

  const images = [
    { id: 1, src: "/Hero.png" },
    { id: 2, src: "/second.png" },
    { id: 3, src: "/Denim.png" },
    { id: 4, src: "/tracpant.png" },
    { id: 5, src: "/vests.png" },
    { id: 6, src: "/bag.png" },
  ];

  const handleClick = (id) => {
    router.push(`/image/${id}`); // navigate to /image/[id]
  };

  return (
    <div className="relative">
      {images.map((img, i) => (
        <img
          key={img.id}
          ref={(el) => (imgRefs.current[i] = el)}
          src={img.src}
          alt={`Hero ${img.id}`}
          onClick={() => handleClick(img.id)}
          className="sticky top-0 w-full h-screen object-cover cursor-pointer"
        />
      ))}
    </div>
  );
};

export default Hero;
