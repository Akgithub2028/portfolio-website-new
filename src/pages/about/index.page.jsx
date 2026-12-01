/* eslint-disable react/jsx-props-no-spreading */
import Hero from '@src/pages/about/components/hero/Hero';
import Overview from '@src/pages/about/components/overview/Overview';
import Services from '@src/pages/about/components/services/Services';
import Process from '@src/pages/about/components/process/Process';
import Toolkit from '@src/pages/about/components/toolkit/Toolkit';
import CustomHead from '@src/components/dom/CustomHead';

const seo = {title:'Aayaann Kausar — About',description:'Aayaann Kausar is an AI Research Engineer and IIT Kharagpur undergraduate working on physical AI, robot policy evaluation in simulation, LLM post-training, and evidence-grounded agents.',keywords:['Aayaann Kausar','IIT Kharagpur','AI Research Engineer','Physical AI','Robotics','SmolVLA','LLM post-training']};
function Page() {
  return (
    <>
      <CustomHead {...seo} />

      <Hero />
      <Overview />
      <Services />
      <Toolkit />
      <Process />
    </>
  );
}

export default Page;
