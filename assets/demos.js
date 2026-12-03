/* ============================================================================
   视频清单 —— 增加 / 删除 / 修改 demo 只需要改这个文件，不用动 index.html
   ----------------------------------------------------------------------------
   src          视频路径（mp4），同目录下同名 .jpg 会被自动用作封面
   title        卡片标题
   instruction  语言指令原文 —— VLA 的核心，别省
   tag          右上角小标签（策略名），可留空
   desc         一两句说明：这段在证明什么
   metric       量化结果，可留空
   ========================================================================== */

window.DEMOS = [
  {
    src: "assets/videos/pi05-sync.mp4",
    title: "π0.5 · 同步推理闭环",
    instruction: "把吸管插进杯子里",
    tag: "π0.5",
    desc: "动作块生成完毕后再下发执行，块与块之间严格串行 —— 作为后续异步推理链路的对照基线。",
    metric: "同步执行 · SFT 基线真机成功率 63%"
  },
  {
    src: "assets/videos/pi05-async-rtc.mp4",
    title: "π0.5 · DAgger + RLT 后异步推理",
    instruction: "把吸管插进杯子里",
    tag: "π0.5",
    desc: "Guided RTC 用上一动作块的残余前缀引导后续生成，异步执行抹平块间停顿；RL Token 在线强化学习后精细段更稳。",
    metric: "真机成功率 ~90% · 约 160 次在线 rollout"
  },
  {
    src: "assets/videos/smolvla-instruction.mp4",
    title: "SmolVLA · 双任务指令跟随",
    instruction: "把蓝色积木放进杯子 / 把蓝色积木堆叠到红色积木上",
    tag: "SmolVLA",
    desc: "Pick & Place 与 Stacking 共用一套权重，冻结 VLM + 动作专家全量微调 30K 步，同一策略按语言指令切换任务。",
    metric: "双任务平均成功率 87% · 指令遵循率 100%"
  },
  {
    src: "assets/videos/smolvla-spatial.mp4",
    title: "SmolVLA · OOD 空间泛化",
    instruction: "把蓝色积木堆叠到红色积木上",
    tag: "SmolVLA",
    desc: "仅在 7 个稀疏目标位（矩形 4 顶点 + 矩形外 3 点）上采集示教，测试放在训练未覆盖的矩形内部与连续轨迹上，用来标定泛化边界。",
    metric: "OOD 泛化成功率 78% · 30 次真机测试"
  }
];
