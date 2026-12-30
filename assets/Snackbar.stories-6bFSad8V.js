import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,n as r,on as i,r as a,s as o,u as s}from"./iframe-DOKdghws.js";import{n as c,t as l}from"./Flex-B_PdxzHn.js";var u,d,f,p;function m(){return(m=e((()=>{a(),c(),t(),n(),u=i(),d={title:`Feedback/Snackbar`,component:o,tags:[`autodocs`],parameters:{},args:{}},f=()=>{let{openSnackbar:e}=s();return(0,u.jsxs)(`div`,{children:[(0,u.jsxs)(l,{direction:`row`,spacing:3,children:[(0,u.jsx)(r,{onClick:()=>e({message:`Message`,color:`danger`,duration:1e3,dismissable:!0}),children:`Alert`}),(0,u.jsx)(r,{onClick:()=>e({message:`This is a longer message`,color:`company`,duration:1e3,dismissable:!0}),children:`Accent`}),(0,u.jsx)(r,{onClick:()=>e({message:`Message`,color:`danger`,duration:1e4,dismissable:!1}),children:`Non-dismissable, 10 seconds`})]}),(0,u.jsx)(o,{})]})},f.__docgenInfo={description:``,methods:[],displayName:`Default`},p=[`Default`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
  const {
    openSnackbar
  } = useSnackbar();
  return <div>
      <Flex direction="row" spacing={3}>
        <Button onClick={() => openSnackbar({
        message: 'Message',
        color: 'danger',
        duration: 1000,
        dismissable: true
      })}>
          Alert
        </Button>
        <Button onClick={() => openSnackbar({
        message: 'This is a longer message',
        color: 'company',
        duration: 1000,
        dismissable: true
      })}>
          Accent
        </Button>
        <Button onClick={() => openSnackbar({
        message: 'Message',
        color: 'danger',
        duration: 1000 * 10,
        dismissable: false
      })}>
          Non-dismissable, 10 seconds
        </Button>
      </Flex>
      <Snackbar />
    </div>;
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Default,p as __namedExportsOrder,d as default};