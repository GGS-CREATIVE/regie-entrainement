// QR code minimal, sans dépendance : mode octet, correction L, versions 1 à 4 (jusqu'à 78 caractères).
// Suit l'algorithme de référence (ISO 18004) ; renvoie un SVG.
(function(){
  const CAP=[0,19,34,55,80], ECC=[0,7,10,15,20], ALIGN=[0,0,18,22,26];
  const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x;}return z&255;};
  function rsDiv(deg){const r=new Array(deg).fill(0);r[deg-1]=1;let root=1;
    for(let i=0;i<deg;i++){for(let j=0;j<deg;j++){r[j]=mul(r[j],root);if(j+1<deg)r[j]^=r[j+1];}root=mul(root,2);}return r;}
  function rsRem(data,div){const r=new Array(div.length).fill(0);
    for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=mul(c,f));}return r;}
  function make(text){
    const bytes=[...new TextEncoder().encode(text)];
    let ver=1;while(ver<=4&&bytes.length+2>CAP[ver])ver++;
    if(ver>4)return null;
    const size=ver*4+17, cap=CAP[ver];
    // bits de données
    const bits=[];const put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push((v>>>i)&1);};
    put(4,4);put(bytes.length,8);bytes.forEach(b=>put(b,8));
    put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0);
    const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b);}
    for(let p=0;data.length<cap;p++)data.push(p%2?0x11:0xEC);
    const all=data.concat(rsRem(data,rsDiv(ECC[ver])));
    // grille
    const M=[...Array(size)].map(()=>new Array(size).fill(false)), F=[...Array(size)].map(()=>new Array(size).fill(false));
    const set=(x,y,d)=>{M[y][x]=d;F[y][x]=true;};
    for(let i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
    const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;
      if(x>=0&&x<size&&y>=0&&y<size)set(x,y,d!==2&&d!==4);}};
    finder(3,3);finder(size-4,3);finder(3,size-4);
    if(ALIGN[ver]){const c=ALIGN[ver];for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(c+dx,c+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);}
    const format=mask=>{const d=(1<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);
      const b=((d<<10)|r)^0x5412, g=i=>((b>>>i)&1)===1;
      for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));
      for(let i=9;i<15;i++)set(14-i,8,g(i));
      for(let i=0;i<8;i++)set(size-1-i,8,g(i));
      for(let i=8;i<15;i++)set(8,size-15+i,g(i));
      set(8,size-8,true);};
    format(0);
    // placement en zigzag
    let k=0;
    for(let right=size-1;right>=1;right-=2){if(right===6)right=5;
      for(let v=0;v<size;v++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?size-1-v:v;
        if(!F[y][x]&&k<all.length*8){M[y][x]=((all[k>>>3]>>>(7-(k&7)))&1)===1;k++;}}}
    const MASKS=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,
      (x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
    const apply=m=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!F[y][x]&&MASKS[m](x,y))M[y][x]=!M[y][x];};
    const penalty=()=>{let p=0,dark=0;
      for(let a=0;a<2;a++)for(let i=0;i<size;i++){let run=1;for(let j=1;j<=size;j++){const c=j<size&&(a?M[j][i]:M[i][j])===(a?M[j-1][i]:M[i][j-1]);
        if(c)run++;else{if(run>=5)p+=run-2;run=1;}}}
      for(let y=0;y<size-1;y++)for(let x=0;x<size-1;x++){const c=M[y][x];if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1])p+=3;}
      M.forEach(r=>r.forEach(c=>dark+=c));p+=Math.floor(Math.abs(dark*20-size*size*10)/(size*size))*10;return p;};
    let best=0,bp=Infinity;
    for(let m=0;m<8;m++){apply(m);format(m);const p=penalty();if(p<bp){bp=p;best=m;}apply(m);}
    apply(best);format(best);
    return M;
  }
  window.QR={matrix:make,svg(text){const M=make(text);if(!M)return '';const n=M.length+8;let d='';
    M.forEach((r,y)=>r.forEach((c,x)=>{if(c)d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';}));
    return '<svg viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="'+n+'" height="'+n+'" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>';}};
})();
