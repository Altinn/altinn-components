import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{on as t}from"./iframe-DOKdghws.js";import{n,t as r}from"./Eye-wHL5j2LE.js";import{n as i,t as a}from"./EyeClosed-Ch1Gp6Tw.js";import{n as o,t as s}from"./MetaItem-CEL20YU-.js";var c,l;function u(){return(u=e((()=>{i(),n(),o(),c=t(),l=({size:e=`xs`,label:t=`Seen by label`,seenByEndUser:n=!1,seenByOthersCount:i=0,onClick:o,...l})=>(0,c.jsx)(s,{size:e,icon:n||i>0?r:a,...l,children:t}),l.__docgenInfo={description:`Dialog seen by. Used to indicate if the dialog has been seen by end user or other users.`,methods:[],displayName:`DialogSeenBy`,props:{loading:{required:!1,tsType:{name:`boolean`},description:``},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`}]},description:``,defaultValue:{value:`'xs'`,computed:!1}},seenByEndUser:{required:!1,tsType:{name:`boolean`},description:`Dialog has been seen by current end user`,defaultValue:{value:`false`,computed:!1}},seenByOthersCount:{required:!1,tsType:{name:`number`},description:`Dialog has been seen by other people`,defaultValue:{value:`0`,computed:!1}},label:{required:!1,tsType:{name:`string`},description:`A label explaining that the dialog have been seen and by whom.`,defaultValue:{value:`'Seen by label'`,computed:!1}},as:{required:!1,tsType:{name:`ElementType`},description:`Render element as a link or button to display more informastion`},onClick:{required:!1,tsType:{name:`MouseEventHandler`},description:`OnClick handler`},href:{required:!1,tsType:{name:`string`},description:`Optional link url`}}}})))()}var d,f,p,m,h,g,_;function v(){return(v=e((()=>{u(),d=t(),f={title:`Inbox/Dialog/DialogSeenBy`,component:l,tags:[`autodocs`],parameters:{},args:{seenByEndUser:!0,seenByOthersCount:2,label:``}},p={args:{seenByEndUser:!1,seenByOthersCount:0}},m={args:{seenByEndUser:!0,seenByOthersCount:0}},h={args:{seenByEndUser:!0,seenByOthersCount:10}},g=({seenByEndUser:e,seenByOthersCount:t})=>{let n=[];e&&n.push(`deg`),t&&n.push(t);let r=`Sett av `+n.join(`+`);return(0,d.jsx)(l,{seenByEndUser:e,seenByOthersCount:t,label:r})},g.__docgenInfo={description:``,methods:[],displayName:`ExampleLabel`,props:{seenByEndUser:{required:!0,tsType:{name:`boolean`},description:``},seenByOthersCount:{required:!0,tsType:{name:`number`},description:``}}},_=[`Unseen`,`seenByEndUser`,`seenByEndUserAndOthers`,`ExampleLabel`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    seenByEndUser: false,
    seenByOthersCount: 0
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    seenByEndUser: true,
    seenByOthersCount: 0
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    seenByEndUser: true,
    seenByOthersCount: 10
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`({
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
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ExampleLabel,p as Unseen,_ as __namedExportsOrder,f as default,m as seenByEndUser,h as seenByEndUserAndOthers};