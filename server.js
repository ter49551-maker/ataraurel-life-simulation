const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");
const app = express(), server = http.createServer(app);
const io = new Server(server,{cors:{origin:"*"},transports:["websocket","polling"],pingInterval:25000,pingTimeout:20000});
app.use(express.static("public"));
app.get("/health",(_,res)=>res.json({ok:true,service:"Ataraurel Life Simulation Multiplayer",roomCapacity:200}));
const rooms=new Map(),players=new Map(),CAP=200;
function code(){const a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s;do{s=Array.from(crypto.randomBytes(6),b=>a[b%a.length]).join("")}while(rooms.has(s));return s}
function summary(r){return{code:r.code,type:r.type,count:r.players.size,capacity:r.capacity}}
function leave(s){let p=players.get(s.id);if(!p)return;let r=rooms.get(p.room);if(r){r.players.delete(s.id);s.to(r.code).emit("player-left",s.id);io.to(r.code).emit("room-count",summary(r));if(!r.players.size)rooms.delete(r.code)}players.delete(s.id)}
function reply(cb,v){if(typeof cb==="function")cb(v)}
io.on("connection",s=>{
 s.on("list-rooms",cb=>reply(cb,[...rooms.values()].filter(r=>r.type==="public").map(summary)));
 s.on("create-room",(d={},cb)=>{if(players.has(s.id))leave(s);let r={code:code(),type:d.type==="public"?"public":"private",owner:s.id,capacity:CAP,players:new Map(),buildings:[],jobs:[]};rooms.set(r.code,r);join(s,r,d.name,cb)});
 s.on("join-room",(d={},cb)=>{let r=rooms.get(String(d.code||"").toUpperCase().replace(/[^A-Z0-9]/g,""));if(!r)return reply(cb,{ok:false,error:"Room tidak ditemukan."});if(r.players.size>=r.capacity)return reply(cb,{ok:false,error:"Room penuh."});if(players.has(s.id))leave(s);join(s,r,d.name,cb)});
 s.on("move",d=>{let p=players.get(s.id);if(!p)return;p.x=Math.max(-38,Math.min(38,+d.x||0));p.z=Math.max(-42,Math.min(38,+d.z||0));p.rotation=+d.rotation||0;s.to(p.room).volatile.emit("player-moved",{id:s.id,x:p.x,z:p.z,rotation:p.rotation})});
 s.on("building-place",b=>{let p=players.get(s.id),r=p&&rooms.get(p.room);if(!r||!b||!["house","farm","barn","office","police","fire","hospital","prison","cityhall","school"].includes(b.type))return;let item={id:String(b.id).slice(0,50),type:b.type,x:Math.max(-38,Math.min(38,+b.x||0)),z:Math.max(-42,Math.min(38,+b.z||0)),by:s.id};r.buildings.push(item);io.to(r.code).emit("building-placed",item)});
 s.on("job-apply",j=>{let p=players.get(s.id),r=p&&rooms.get(p.room);if(!r)return;const allowed=["farmer","rancher","office","police","firefighter","doctor","nurse","paramedic","mayor","president"];if(!allowed.includes(j.job))return;r.jobs.push({player:s.id,job:j.job,name:String(j.name||"").slice(0,40),at:Date.now()});io.to(r.code).emit("job-notice",{player:s.id,job:j.job})});
 s.on("chat",t=>{let p=players.get(s.id);if(!p)return;let v=String(t||"").trim().slice(0,240);if(v)io.to(p.room).emit("chat",{name:p.name,text:v,at:Date.now()})});
 s.on("disconnect",()=>leave(s));
});
function join(s,r,name,cb){let existing=[...r.players.values()];let p={id:s.id,name:String(name||"Player").slice(0,20),room:r.code,x:0,z:10,rotation:0};r.players.set(s.id,p);players.set(s.id,p);s.join(r.code);let data={ok:true,room:summary(r),players:existing,state:{buildings:r.buildings}};s.emit("room-joined",data);s.to(r.code).emit("player-joined",p);io.to(r.code).emit("room-count",summary(r));reply(cb,data)}
server.listen(process.env.PORT||3000,"0.0.0.0",()=>console.log("Ataraurel Life Simulation server running"));
