
import HeroSection from "../Welcome/HeroSection";
import Service from "../Welcome/Service";
import Work from "../Welcome/Work";
import About from "../Welcome/About";
import Review from "../Welcome/Review";
import Contact from "../Welcome/Contact";
// import Count from "../counter";

export default function HomePage() {
  return (
    <main>
      <div id="home"><HeroSection /></div>
      <div id="service"><Service /></div>
      <div id="work"><Work /></div>
      <div id="about"><About /></div>
      <div id="review"><Review /></div>
      <div id="contact"><Contact /></div>
     
    </main>
  );
}