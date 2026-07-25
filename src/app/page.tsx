import { Profile } from "@/components/Profile";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { ContactForm } from "@/components/ContactForm";

const Home = () => {
  return (
    <div className="space-y-16">
      <Profile />
      <Skills />
      <Projects />
      <Contact />
      <ContactForm />
    </div>
  );
};

export default Home;
