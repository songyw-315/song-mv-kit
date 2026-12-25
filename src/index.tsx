import React from 'react';
import {AbsoluteFill,Composition,registerRoot,Sequence,Audio,staticFile,Img} from 'remotion';
import {CameraMotion,Parallax,BeatSync,LyricTimeline,MaskTransition,Lyric} from './components';
type Props={bpm:number;audio:string;image:string;lyrics:Lyric[]};
const defaults:Props={bpm:108,audio:'',image:'',lyrics:[{start:0,end:3,text:'第一段字幕'},{start:3,end:6,text:'第二段字幕'}]};
const MV=({bpm,audio,image,lyrics}:Props)=><AbsoluteFill style={{background:'#102744',fontFamily:'Arial, Microsoft YaHei, sans-serif'}}>{audio&&<Audio src={staticFile(audio)}/>}<CameraMotion duration={180}><Parallax duration={180} layers={[{depth:.2,content:<AbsoluteFill style={{background:'linear-gradient(145deg,#102744,#397eb0)'}}/>},{depth:1,content:image?<Img src={staticFile(image)} style={{width:'100%',height:'100%',objectFit:'cover'}}/>:<AbsoluteFill style={{justifyContent:'center',alignItems:'center',color:'white',fontSize:100,fontWeight:900}}>SONG</AbsoluteFill>} ]}/></CameraMotion><Sequence from={90}><MaskTransition><BeatSync bpm={bpm} offset={-3}><AbsoluteFill style={{justifyContent:'center',alignItems:'center',color:'white',fontSize:72,background:'#163b62'}}>SONG / 02</AbsoluteFill></BeatSync></MaskTransition></Sequence><LyricTimeline lyrics={lyrics}/></AbsoluteFill>;
const Root=()=> <Composition id="SongMV" component={MV} width={1080} height={1920} fps={30} durationInFrames={180} defaultProps={defaults}/>;
registerRoot(Root);
