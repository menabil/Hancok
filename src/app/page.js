import { Banner } from "@/components/home/Banner";
import { About } from "@/components/home/About";
import { Popular } from "@/components/home/Popular";
import { Live } from "@/components/home/Live";
import { Sale } from "@/components/home/Sale";
import { Accessories } from "@/components/home/Accessories";
import { Team } from "@/components/home/Team";
import { Qna } from "@/components/home/Qna";

export default function HomePage() {
  return (
    <>
      <Banner />
      <About />
      <Popular />
      <Live />
      <Sale />
      <Accessories />
      <Team />
      <Qna />
    </>
  );
}
