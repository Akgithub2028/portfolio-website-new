const containt = [
  {
    smallTitle: "Robotics",
    bigTitle: "Physical AI & robotics",
    desc: [
      <p key="robotics-policy" className="p-l">I evaluate vision-language-action policies for robotic manipulation in simulation.</p>,
      <p key="robotics-evaluation" className="p-l">In Efficient-SmolVLA, I profiled replanning on a Tesla T4 and compared task success across matched LIBERO-Spatial rollouts.</p>,
    ],
    options: [
      {
        title: "Vision-language-action policies",
        desc: "SmolVLA uses images, language instructions, and robot state to predict actions.",
      },
      {
        title: "Closed-loop simulation",
        desc: "LeRobot and MuJoCo rollouts pair policies on identical LIBERO-Spatial tasks and initial states.",
      },
      {
        title: "GPU inference profiling",
        desc: "I measured the effect of FP16, CUDA Graph replay, and fewer integration steps on replanning latency.",
      },
      {
        title: "Rollout analysis",
        desc: "I compared task success, latency, and gripper action traces to understand changes in policy behavior.",
      },
    ],
  },
  {
    smallTitle: "Agents",
    bigTitle: "AI agents & retrieval",
    desc: [
      <div key="0-desc-0" className="p-l">{"I design multi-agent systems that connect retrieval, tools, and data."}</div>,
      <div key="0-desc-1" className="p-l">{"NexusAgent and Nova turn these components into traceable workflows."}</div>,
    ],
    options: [
      {
        "title": "Multi-agent orchestration",
        "desc": "LangGraph agents with shared state, routing, and human approval."
      },
      {
        "title": "Retrieval-augmented generation",
        "desc": "Milvus and ChromaDB, BM25/RRF retrieval, and BGE reranking."
      },
      {
        "title": "Tool use & SQL",
        "desc": "MCP interfaces, SQLGlot validation, and read-only database access."
      },
      {
        "title": "Tracing & evaluation",
        "desc": "LangSmith traces, retrieval metrics, and automated failure-case tests."
      }
    ],
  },
  {
    smallTitle: "Models",
    bigTitle: "Model adaptation & inference",
    desc: [
      <div key="1-desc-0" className="p-l">{"I fine-tune language models and study adaptation and knowledge retention."}</div>,
    ],
    options: [
      {
        "title": "LLM fine-tuning",
        "desc": "4-bit NF4 QLoRA with Hugging Face Transformers, PEFT, and TRL."
      },
      {
        "title": "Continual learning",
        "desc": "PCA-ranked activation drift and Subspace Feature Preservation."
      },
      {
        "title": "Sequence modelling",
        "desc": "Transformer pretraining with masked autoencoders for market-state forecasting."
      },
      {
        "title": "Model evaluation",
        "desc": "Paired benchmarks, ROUGE-L, BERTScore, and regression analysis."
      },
      {
        "title": "Formal verification",
        "desc": "A conditional forgetting bound verified in Lean 4."
      }
    ],
  },
  {
    smallTitle: "Speech",
    bigTitle: "Speech & streaming",
    desc: [
      <div key="2-desc-0" className="p-l">{"I build multilingual speech pipelines with explicit turn control."}</div>,
      <div key="2-desc-1" className="p-l">{"The work connects capture, recognition, translation, and synthesis."}</div>,
    ],
    options: [
      {
        "title": "Audio processing",
        "desc": "AudioWorklet, 20 ms frames, voice activity detection, and polyphase resampling."
      },
      {
        "title": "Speech models",
        "desc": "Groq Whisper, GPT-OSS 20B, and ElevenLabs Flash v2.5."
      },
      {
        "title": "Streaming services",
        "desc": "FastAPI WebSockets, turn IDs, and stale-output filtering."
      },
      {
        "title": "Latency & reliability",
        "desc": "Stage timings, p50/p95 measurements, and 27 backend tests."
      }
    ],
  },
];
export default containt;
