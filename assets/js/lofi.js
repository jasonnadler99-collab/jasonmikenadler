/* Original procedural instrumental LoFi; no recordings or samples. */
(function(){
"use strict";
var tracks=[
{title:"Rain on the Window",bpm:72,seed:901,chords:[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,65]]},
{title:"Late Night in Berlin",bpm:78,seed:223,chords:[[50,53,57,60],[55,58,62,65],[48,52,55,59],[57,60,64,67]]},
{title:"Coffee & Vinyl",bpm:84,seed:337,chords:[[60,64,67,71],[57,60,64,67],[62,65,69,72],[55,59,62,65]]},
{title:"Quiet Platform",bpm:70,seed:414,chords:[[52,55,59,62],[48,52,55,59],[55,59,62,66],[57,60,64,67]]},
{title:"Golden Hour",bpm:88,seed:585,chords:[[53,57,60,64],[55,59,62,65],[52,55,59,62],[57,60,64,67]]},
{title:"Soft Focus",bpm:76,seed:629,chords:[[58,62,65,69],[55,58,62,65],[60,63,67,70],[53,57,60,63]]},
{title:"Midnight Notebook",bpm:68,seed:742,chords:[[59,62,66,69],[55,59,62,66],[57,60,64,67],[54,57,61,64]]},
{title:"Sunday Morning",bpm:82,seed:863,chords:[[62,66,69,73],[59,62,66,69],[55,59,62,66],[57,61,64,67]]},
{title:"After the Rain",bpm:74,seed:948,chords:[[57,60,64,71],[55,59,62,66],[53,57,60,64],[52,55,59,62]]},
{title:"Distant Lights",bpm:80,seed:1051,chords:[[48,52,55,59],[50,53,57,60],[52,55,59,62],[55,59,62,65]]}
];
function render(index,rate){rate=rate||22050;var track=tracks[index];if(!track)throw Error("Unknown track");var beat=60/track.bpm,bars=20,seconds=bars*4*beat+1.6,n=Math.ceil(seconds*rate),samples=new Float32Array(n),seed=track.seed;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function add(start,duration,fn){var offset=Math.round(start*rate),length=Math.min(n-offset,Math.ceil(duration*rate));for(var i=0;i<length;i++)samples[offset+i]+=fn(i/rate);}
function note(m,start,dur,amp,voice){var freq=440*Math.pow(2,(m-69)/12),p=2*Math.PI*freq;add(start,dur,function(t){var attack=Math.min(1,t/(voice==="bass"?.025:.014)),end=Math.min(1,(dur-t)/.10),env=attack*end*Math.exp(-t*(voice==="bass"?2.5:2.1));return amp*env*(Math.sin(p*t)+.19*Math.sin(2*p*t)*Math.exp(-t*5)+.07*Math.sin(3*p*t));});}
function kick(t){add(t,.25,function(x){return .28*Math.sin(2*Math.PI*(43*x+1.8*(1-Math.exp(-x*35))))*Math.exp(-x*17)*Math.min(1,x/.003);});}
function snare(t){var prev=0;add(t,.19,function(x){var r=rnd()*2-1;prev=prev*.55+r*.45;return (.11*(r-prev)+.038*Math.sin(2*Math.PI*170*x))*Math.exp(-x*24)*Math.min(1,x/.002);});}
function hat(t,amp){var prev=0;add(t,.065,function(x){var r=rnd()*2-1,v=r-prev;prev=r;return v*amp*Math.exp(-x*65)*Math.min(1,x/.001);});}
for(var b=0;b<bars;b++){var start=b*4*beat,ch=track.chords[b%track.chords.length],root=ch[0]-12;while(root>43)root-=12;
for(var j=0;j<ch.length;j++){note(ch[j],start+j*.021,beat*2.7,.043,"keys");if(b%2===0)note(ch[j],start+beat*2.55+j*.016,beat*1.35,.028,"keys");}
note(root,start,beat*1.3,.115,"bass");note(root,start+beat*2,beat*.88,.09,"bass");if(b%2===1)note(root+7,start+beat*3.1,beat*.62,.063,"bass");
kick(start);kick(start+beat*(b%2===0?2.45:2));snare(start+beat*1.035);snare(start+beat*3.025);
for(var h=0;h<8;h++)hat(start+beat*(h*.5+(h%2?.055:0)),h%2?.018:.028);
if(b%4!==3){var m=ch[(b+track.seed)%ch.length]+12;note(m,start+beat*.55,beat*.85,.046,"keys");note(ch[(b+2)%ch.length]+12,start+beat*2.65,beat*.9,.033,"keys");}
}
var lag=Math.round(beat*.75*rate),lag2=Math.round(beat*1.5*rate);for(var i=n-1;i>=lag;i--)samples[i]+=.13*samples[i-lag]+(i>=lag2?.065*samples[i-lag2]:0);
var low=0;for(var i=0;i<n;i++){low=low*.24+samples[i]*.76;var fade=Math.min(1,i/(rate*.2),(n-1-i)/(rate*.8));samples[i]=Math.tanh((low+(rnd()*2-1)*.0018)*1.15)*fade;}
var buf=new ArrayBuffer(44+n*2),v=new DataView(buf);function tag(offset,s){for(var i=0;i<s.length;i++)v.setUint8(offset+i,s.charCodeAt(i));}tag(0,"RIFF");v.setUint32(4,36+n*2,true);tag(8,"WAVE");tag(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,"data");v.setUint32(40,n*2,true);for(var i=0;i<n;i++)v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,samples[i]))*32767),true);return buf;}
window.SiteLoFi=Object.freeze({tracks:tracks.map(function(t){return {title:t.title,bpm:t.bpm}}),render:render});
})();