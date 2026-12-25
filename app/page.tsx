import HeroScection from "./components/HeroScection";
import Skeleton from "./components/Skeleton";

export default function HomePage() {
  return (
 <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 lg:gap-[36px] lg:px-8">
  <Skeleton/>
  <HeroScection/>
 </div>
  )
}
