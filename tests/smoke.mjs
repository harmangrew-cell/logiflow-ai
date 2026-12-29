// Mock-based integration smoke checks. No real JWT keys, Cloudflare services or credentials. Run from the project root.
import fs from 'node:fs';import assert from 'node:assert/strict';
const source=fs.readFileSync('src/index.js','utf8')
.replace('import { DurableObject } from "cloudflare:workers";','class DurableObject {constructor(ctx){this.ctx=ctx}}')
.replace('import { jwtVerify, createRemoteJWKSet } from "jose";',`const createRemoteJWKSet=url=>url;
const jwtVerify=async (token,jwks,opts)=>{
 if(!["alice","bob"].includes(token)||opts.issuer!=="https://test.cloudflareaccess.com"||opts.audience!=="demo-aud"||!opts.algorithms.includes("RS256")) throw Error("Invalid");
 return {payload:{sub:token,exp:9999999999}};
};`);
const {default:worker,ChatSession}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const objects=new Map();let aiCalls=0;
function get(id){
 if(!objects.has(id)){
   const m=new Map();
   const storage={get:async k=>m.get(k),put:async(k,v)=>{typeof k==="object"?Object.entries(k).forEach(([a,b])=>m.set(a,structuredClone(b))):m.set(k,structuredClone(v))},delete:async k=>m.delete(k),list:async({prefix,limit=Infinity})=>new Map([...m].filter(([k])=>k.startsWith(prefix)).slice(0,limit)),transaction:async callback=>callback()};
   objects.set(id,new ChatSession({storage},{}));
 }
 return objects.get(id);
}
const base={ACCESS_TEAM_DOMAIN:"https://test.cloudflareaccess.com",ACCESS_AUD:"demo-aud",CHAT_SESSION:{idFromName:x=>x,get},ASSETS:{fetch:async()=>new Response("LogiFlow",{headers:{"Content-Type":"text/html"}})},AI:{run:async()=>{aiCalls++;return {response:{drafts:[{title:"Check capacity",owner:"Transport",reason:"Capacity risk",dueInDays:1},{title:"Request ETA",owner:"Operations",reason:"Assess impact",dueInDays:2}]}}}}};
const origin="https://logiflow.example";
const req=(path,{token,method="GET",body,local=false,originHeader,ctype="application/json",env=base}={})=>{
 const root=local?"http://127.0.0.1:8787":origin;
 const headers={};
 if(token)headers["Cf-Access-Jwt-Assertion"]=token;
 if(method!=="GET"){headers["content-type"]=ctype;headers.Origin=originHeader||root;}
 return worker.fetch(new Request(root+path,{method,headers,...(body!==undefined?{body:typeof body==="string"?body:JSON.stringify(body)}:{})}),local?{...env,DEMO_LOCAL:"true"}:env);
};
assert.equal((await req("/")).status,403);
assert.equal((await req("/api/actions",{token:"bad"})).status,403);
assert.equal((await req("/api/actions",{token:"alice",env:{...base,ACCESS_AUD:""}})).status,403);
assert.equal((await req("/api/actions",{env:{...base,DEMO_LOCAL:"true"}})).status,403);
assert.equal((await req("/",{token:"alice"})).status,200);
let r=await req("/api/actions",{local:true});assert.equal(r.status,200);assert(objects.has("logiflow-demo-workspace"));
const action={id:"11111111-1111-4111-8111-111111111111",shipmentId:"LF-1002",title:"Check paperwork",owner:"Customs",notes:"Test",priority:"Critical",dueDate:"2026-12-31",status:"Open",createdAt:"1999-01-01",resolvedAt:"1999-01-01"};
r=await req("/api/actions",{method:"POST",body:{action},local:true});assert.equal(r.status,200);assert.notEqual((await r.json()).action.createdAt,"1999-01-01");
r=await req("/api/actions",{method:"POST",body:{action},token:"alice"});assert.equal(r.status,200);const created=(await r.json()).action.createdAt;
r=await req("/api/actions",{token:"bob"});assert.equal((await r.json()).actions.length,8);
r=await req("/api/actions",{token:"alice"});assert.equal((await r.json()).actions.length,9);assert.equal(r.headers.get("Cache-Control"),"no-store");
r=await req("/api/actions",{method:"POST",body:{action:{...action,status:"Resolved"}},token:"alice"});assert.equal(r.status,200);const updated=(await r.json()).action;assert.equal(updated.createdAt,created);assert(updated.resolvedAt);
r=await req("/api/actions",{method:"POST",body:{action},token:"alice",originHeader:"https://evil.example"});assert.equal(r.status,403);
r=await req("/api/actions",{method:"POST",body:{action:{...action,dueDate:"2026-02-30"}},token:"alice"});assert.equal(r.status,400);
r=await req("/api/actions",{method:"POST",body:{action:{...action,title:"x".repeat(1001)}},token:"alice"});assert.equal(r.status,400);
r=await req("/api/actions",{method:"POST",body:"x".repeat(65537),token:"alice"});assert.equal(r.status,413);
r=await req("/api/actions",{method:"POST",body:"not-json",token:"alice"});assert.equal(r.status,400);
r=await req("/api/actions",{method:"POST",body:{action},token:"alice",ctype:"text/plain"});assert.equal(r.status,415);
assert.equal((await req("/api/actions",{method:"DELETE",body:{actionId:action.id},token:"bob"})).status,200);
assert.equal((await (await req("/api/actions",{token:"alice"})).json()).actions.length,9);
const sessionId="22222222-2222-4222-8222-222222222222";
await req("/api/history?sessionId="+sessionId,{token:"alice"});
await req("/api/history?sessionId="+sessionId,{token:"bob"});
assert.equal([...objects.keys()].filter(k=>k.endsWith(":chat:"+sessionId)).length,2);
const shipment={id:"LF-1004",destination:"London",hardware:"Server",eta:"Dec 16",status:"At Risk",priority:"Critical",issue:"Carrier capacity constraints"};
for(let i=0;i<10;i++)assert.equal((await req("/api/action-drafts",{method:"POST",body:{shipment},token:"alice"})).status,200);
assert.equal((await req("/api/action-drafts",{method:"POST",body:{shipment},token:"alice"})).status,429);assert.equal(aiCalls,10);
assert.equal((await req("/api/action-drafts",{method:"POST",body:{shipment},token:"bob"})).status,200);
assert.equal((await req("/api/action-drafts",{method:"POST",body:{shipment},local:true})).status,200);
assert.equal(aiCalls,12);
console.log("PASS: fail-closed auth, local bypass boundary, static assets, per-identity actions and chat isolation, server timestamps, cross-origin and body validation, AI quotas and phase10 drafting.");

const demoEnv={...base,DEMO_LOCAL_SEED:"true"};
let original=await (await req("/api/actions",{local:true})).json();assert.equal(original.actions.length,1);assert.equal(original.demo,null);
let first=await (await req("/api/actions",{local:true,env:demoEnv})).json();
assert.equal(first.actions.length,8);assert.equal(first.demo.seededCount,8);
let again=await (await req("/api/actions",{local:true,env:demoEnv})).json();assert.deepEqual(first,again);
const front=fs.readFileSync("public/app.js","utf8");
const build=Function(front.slice(front.indexOf("function buildManagementReport("),front.indexOf("function renderReportBars("))+";return buildManagementReport")();
const report=build(first.actions,[],new Date(first.demo.anchor+"T12:00:00Z"));
assert.deepEqual([report.total,report.open,report.inProgress,report.resolved,report.overdue,report.completionRate,report.onTimeRate,report.averageResolutionHours],[8,3,2,3,2,38,67,48]);
let target=first.actions[0];
let edit=await req("/api/actions",{local:true,env:demoEnv,method:"POST",body:{action:{...target,title:"Updated fixture"}}});assert.equal(edit.status,200);assert.equal((await edit.json()).action.createdAt,target.createdAt);
for(const a of first.actions)assert.equal((await req("/api/actions",{local:true,env:demoEnv,method:"DELETE",body:{actionId:a.id}})).status,200);
let empty=await (await req("/api/actions",{local:true,env:demoEnv})).json();assert.equal(empty.actions.length,0);assert.deepEqual(empty.demo,first.demo);
assert.deepEqual(await (await req("/api/actions",{local:true})).json(),original);
await req("/api/history?sessionId="+sessionId,{local:true,env:demoEnv});assert(objects.has("local:curated-demo-v1:chat:"+sessionId));
console.log("PASS: stable fixture, local isolation, no reseeding after deletion, editable fixture, demo chat scope, expected management metrics.");
