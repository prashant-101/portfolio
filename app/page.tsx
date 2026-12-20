import Projects from "@/components/projects/Project";
import TimelineGallery from "@/components/timelineGallery/timelineGallery";
import HomeIntro from "@/components/landing/HomeIntro";
import "..//app/page.scss"
export default function Home() {
  return (
    <main>
       <HomeIntro />
      {/* Other sections */}
 
      <Projects />
     

     <TimelineGallery />

    </main>
  );
}