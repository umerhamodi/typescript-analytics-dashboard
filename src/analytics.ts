export function forecast(d:number[]):number[]{const n=d.length;let sx=0,sy=0,sxy=0,sx2=0;d.forEach((v,i)=>{sx+=i;sy+=v;sxy+=i*v;sx2+=i*i});const m=(n*sxy-sx*sy)/(n*sx2-sx*sx),c=(sy-m*sx)/n;return[0,1,2].map(i=>Math.round(m*(n+i)+c))}
export function funnel(a:number,b:number){return b/a}
