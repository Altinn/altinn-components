var c=Object.defineProperty;var a=(e,p)=>c(e,"name",{value:p,configurable:!0});import{a8 as o,ab as d}from"./iframe-DVBLGhVg.js";import{t}from"./transmissions-CzpltUNx.js";import{T as n}from"./Transmission-1oiAGQwm.js";import{L as i}from"./List-BLcPSVwq.js";const m=t,u={title:"Inbox/Transmission",component:n,parameters:{},args:{...m[0]}},s=a(()=>o.jsx(i,{spacing:2,children:o.jsx(n,{...t[0]})}),"Default"),r=a(()=>o.jsx(i,{spacing:2,children:m.map(e=>d.createElement(n,{...e,key:e.id}))}),"UsingBadges");s.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"UsingBadges"};const g=["Default","UsingBadges"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  return <List spacing={2}>
      <Transmission {...transmissions[0] as TransmissionProps} />
    </List>;
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  return <List spacing={2}>
      {transmissionProps.map(props => <Transmission {...props} key={props.id} />)}
    </List>;
}`,...r.parameters?.docs?.source}}};const j=Object.freeze(Object.defineProperty({__proto__:null,Default:s,UsingBadges:r,__namedExportsOrder:g,default:u},Symbol.toStringTag,{value:"Module"}));export{s as D,j as T,r as U};
