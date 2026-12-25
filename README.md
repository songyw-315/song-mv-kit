# SONG MV Kit V0.1
Windows PowerShell: install Node.js 22 LTS (or compatible LTS), extract this folder, open terminal here, run `npm install`, then `npm run studio`, `npm run preview`, `npm run render`. First installation/browser download requires network; subsequent local renders need no AI API. Output: out/preview.mp4 (540x960), out/final.mp4 (1080x1920). Both 30 fps, 6 seconds. 

复制 props.example.json 为 props.json，将自己的合法音频及图片放进 public 文件夹，填写 audio/image 文件名（含扩展名），歌词 start/end 单位为秒。空字符串表示不使用素材。Studio 默认展示内置示例；命令行渲染读取 props.json。完整歌曲需修改 src/index.tsx 的 durationInFrames、镜头 Sequence 及动画时长。横屏修改 Composition width/height 并调整字幕布局。BPM 为人工输入，offset 为局部时间轴首拍秒数，不自动检测音乐节拍。Parallax 图层需自行准备透明素材；示例不是角色动画。MaskTransition 放在 Sequence 内以使用局部帧。预览与正式渲染默认并发2，可在 scripts/render.mjs 修改为1以降低内存压力。

五个组件位于 src/components.tsx。CameraMotion 参数 x/y 为像素，duration 为帧；Parallax depth 为相对移动倍数；BeatSync strength 为缩放幅度；LyricTimeline 使用秒；MaskTransition duration 为帧。此工程为独立示例，不覆盖现有工程。尚未安装依赖或执行真实渲染验证；如报错请保留完整终端日志。商业使用请核对 Remotion 许可及素材权利。
