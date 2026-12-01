import clsx from 'clsx';
import Link from 'next/link';
import styles from '@src/pages/about/components/overview/styles/overview.module.scss';

export default function Overview() {
  return <section className={clsx(styles.root, 'layout-grid-inner')}>
    <h3 className={clsx(styles.title, 'h3')}>Research &amp; experience</h3>
    <p className={clsx(styles.text, 'p-l', styles.myStory)}>Background</p>
    <div className={styles.desc}>
      <p className="h6">I’m a Chemical Engineering undergraduate at IIT Kharagpur, pursuing a minor in Artificial Intelligence. In my independent research, I use controlled fine-tuning experiments to study why language models forget earlier tasks. I’ve also verified a conditional forgetting bound in Lean 4.</p>
      <p className={clsx(styles.paddingTop, 'h6')}>My work in physical AI focuses on how quickly robot policies can respond to new observations. In <Link className={styles.projectLink} href="/projects/efficient-smolvla">Efficient-SmolVLA</Link>, I measured replanning latency on a Tesla T4 and compared task success on the same simulated manipulation tasks. I also build evidence-grounded agent workflows with NexusAgent and Nova.</p>
      <h4 className={clsx(styles.paddingTop, 'h6', 'bold')}>Summer Research Intern · IIIT Bangalore</h4>
      <p className="p-l"><time dateTime="2025-05">May</time>–<time dateTime="2025-08">August 2025</time></p>
      <p className="h6">I benchmarked INT8 DistilBERT on CICIDS2018, measuring 2.41× faster CPU inference and 91% accuracy versus 96% in FP32 on 500 samples. I also exported attention tensors for Vitis HLS FPGA prototyping.</p>
      <p className={clsx(styles.paddingTop, 'h6')}>I placed 9th globally among more than 5,000 entrants in Wunder Fund’s 2025 market forecasting challenge. As a member of the Kharagpur Data Analytics Group from March to August 2025, I led a nine-person team to first place in its internal hackathon on multimodal medical AI.</p>
    </div>
  </section>;
}
