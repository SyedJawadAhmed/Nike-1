import Banner from "@/Components/Banner";
import HomeSection2 from "@/Components/HomeSection2";
import HomeSection3 from "@/Components/HomeSection3";
import Nav from "@/Components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
  <div>
    <Nav />
    {/* <Banner /> */}
    <HomeSection2 />
      <HomeSection3 />
  </div>
  );
}
