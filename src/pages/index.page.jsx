/* eslint-disable react/jsx-props-no-spreading */
import Home from '@src/pages/components/home/Index';
import About from '@src/pages/components/about/Index';
import Quote from '@src/pages/components/quote/Index';
import Projects from '@src/pages/components/projects/Index';
import Clients from '@src/pages/components/clients/Index';
import CustomHead from '@src/components/dom/CustomHead';

const keywords = ['Aayaann Kausar', 'AI Research Engineer', 'IIT Kharagpur', 'Physical AI', 'Robotics', 'SmolVLA', 'LLM post-training', 'LangGraph'];

function Page() {
  return (
    <>
      <CustomHead keywords={keywords} />
      <Home />
      <About />
      <Clients />
      <Quote />
      <Projects />
    </>
  );
}

export default Page;
