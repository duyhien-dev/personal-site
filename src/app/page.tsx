import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

// Trang chủ: ghép các phần theo thứ tự. Muốn đổi thứ tự hoặc ẩn một phần,
// chỉ cần di chuyển hoặc xoá dòng tương ứng bên dưới.
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
