/* eslint-disable react/jsx-props-no-spreading */
import Hero from '@src/pages/about/components/hero/Hero';
import Overview from '@src/pages/about/components/overview/Overview';
import Services from '@src/pages/about/components/services/Services';
import Process from '@src/pages/about/components/process/Process';
import Toolkit from '@src/pages/about/components/toolkit/Toolkit';
import CustomHead from '@src/components/dom/CustomHead';

const seo = {title:'Aayaann Kausar — About',description:'Aayaann Kausar is an AI Research Engineer and IIT Kharagpur undergraduate. His work spans LLM post-training, GPU inference profiling, and evidence-grounded agents.',keywords:['Aayaann Kausar','IIT Kharagpur','AI Research Engineer','SmolVLA','LLM post-training']};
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
