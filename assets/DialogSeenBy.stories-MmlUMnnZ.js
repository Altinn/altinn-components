var c=Object.defineProperty;var i=(s,e)=>c(s,"name",{value:e,configurable:!0});import{a8 as u}from"./iframe-DVBLGhVg.js";import{M as y}from"./MetaItem-Bl1hqr82.js";import{S as B}from"./Eye-CtZU5ieA.js";import{S as b}from"./EyeClosed-T4Mk2eD8.js";import"./preload-helper-Cc2_yIPf.js";import"./ProgressIcon-D-ijki4X.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./Tooltip--Ig9WEP_.js";const d=i(({size:s="xs",label:e="Seen by label",seenByEndUser:n=!1,seenByOthersCount:l=0,onClick:f,...p})=>{const m=n||l>0?B:b;return u.jsx(y,{size:s,icon:m,...p,children:e})},"DialogSeenBy");d.__docgenInfo={description:"Dialog seen by. Used to indicate if the dialog has been seen by end user or other users.",methods:[],displayName:"DialogSeenBy",props:{loading:{required:!1,tsType:{name:"boolean"},description:""},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"}]},description:"",defaultValue:{value:"'xs'",computed:!1}},seenByEndUser:{required:!1,tsType:{name:"boolean"},description:"Dialog has been seen by current end user",defaultValue:{value:"false",computed:!1}},seenByOthersCount:{required:!1,tsType:{name:"number"},description:"Dialog has been seen by other people",defaultValue:{value:"0",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"A label explaining that the dialog have been seen and by whom.",defaultValue:{value:"'Seen by label'",computed:!1}},as:{required:!1,tsType:{name:"ElementType"},description:"Render element as a link or button to display more informastion"},onClick:{required:!1,tsType:{name:"MouseEventHandler"},description:"OnClick handler"},href:{required:!1,tsType:{name:"string"},description:"Optional link url"}}};const D={title:"Inbox/Dialog/DialogSeenBy",component:d,tags:["autodocs"],parameters:{},args:{seenByEndUser:!0,seenByOthersCount:2,label:""}},a={args:{seenByEndUser:!1,seenByOthersCount:0}},t={args:{seenByEndUser:!0,seenByOthersCount:0}},o={args:{seenByEndUser:!0,seenByOthersCount:10}},r=i(({seenByEndUser:s,seenByOthersCount:e})=>{const n=[];s&&n.push("deg"),e&&n.push(e);const l="Sett av "+n.join("+");return u.jsx(d,{seenByEndUser:s,seenByOthersCount:e,label:l})},"ExampleLabel");r.__docgenInfo={description:"",methods:[],displayName:"ExampleLabel",props:{seenByEndUser:{required:!0,tsType:{name:"boolean"},description:""},seenByOthersCount:{required:!0,tsType:{name:"number"},description:""}}};const L=["Unseen","seenByEndUser","seenByEndUserAndOthers","ExampleLabel"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    seenByEndUser: false,
    seenByOthersCount: 0
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    seenByEndUser: true,
    seenByOthersCount: 0
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    seenByEndUser: true,
    seenByOthersCount: 10
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({
  seenByEndUser,
  seenByOthersCount
}: {
  seenByEndUser: boolean;
  seenByOthersCount: number;
}) => {
  const seenByLabel = [];
  if (seenByEndUser) {
    seenByLabel.push('deg');
  }
  if (seenByOthersCount) {
    seenByLabel.push(seenByOthersCount);
  }
  const label = 'Sett av ' + seenByLabel.join('+');
  return <DialogSeenBy seenByEndUser={seenByEndUser} seenByOthersCount={seenByOthersCount} label={label} />;
}`,...r.parameters?.docs?.source}}};export{r as ExampleLabel,a as Unseen,L as __namedExportsOrder,D as default,t as seenByEndUser,o as seenByEndUserAndOthers};
