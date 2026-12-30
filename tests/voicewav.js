// Makes the recordings that addvoice.js and addvoice2.js use: each line is a tone of its own pitch, long for the slow reading and short for the everyday one.
const SR=16000;
function wav(parts){const n=parts.reduce((t,p)=>t+p[1]*SR,0)|0,b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(2*SR,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(2*n,40);
 let i=0;for(const [hz,d,v=.3] of parts)for(let k=0;k<(d*SR|0)&&i<n;k++,i++)b.writeInt16LE(((hz?v*Math.sin(2*Math.PI*hz*k/SR):0)+(Math.random()-.5)*.003)*32767|0,44+2*i);return b}
const hz=i=>300+20*i, line=i=>[[hz(i),1.1,i%3?.4:.1],[0,1.5],[hz(i),.6,i%2?.6:.15],[0,1.8]], all=[...Array(30)].map((_,i)=>i+1);
exports.wav=wav;exports.hz=hz;exports.line=line;exports.all=all;exports.file=(name,buffer)=>({name,mimeType:'audio/wav',buffer});
