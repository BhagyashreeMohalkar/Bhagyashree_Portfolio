import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return <div className="page-shell"><Navbar /><main><Hero /><About /><Experience /><Skills /><Projects /><Achievements /><Certifications /><Contact /></main></div>;
}
