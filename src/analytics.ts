export interface EventRow{channel:string;conversions:number;revenue:number}
export interface Kpis{conversions:number;revenue:number;avgRevenue:number;bestChannel:string}
export function computeKpis(rows:EventRow[]):Kpis{const conversions=rows.reduce((s,r)=>s+r.conversions,0);const revenue=rows.reduce((s,r)=>s+r.revenue,0);const best=[...rows].sort((a,b)=>b.revenue-a.revenue)[0];return{conversions,revenue,avgRevenue:conversions?revenue/conversions:0,bestChannel:best?.channel??"—"}}
