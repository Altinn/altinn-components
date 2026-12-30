import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,n,on as r,r as i}from"./iframe-DOKdghws.js";import{n as a,t as o}from"./AccountNotificationSettings-2K4muUkC.js";import{n as s,t as c}from"./ButtonGroup-HQU94gWk.js";import{n as l,t as u}from"./List-DkJtv32b.js";import{n as d,t as f}from"./SettingsItem-DK3NYEwN.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./ModalBody-818SoV6Q.js";var y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{y=t(),a(),i(),s(),l(),g(),h(),m(),d(),b=r(),x={title:`Account/AccountNotificationSettings`,component:o,tags:[`autodocs`],parameters:{}},S={args:{}},C=e=>{let[t,n]=(0,y.useState)({...e}),r=e=>{let{type:t,checked:r,name:i,value:a}=e.target;n(t===`checkbox`?e=>({...e,[i]:r}):e=>({...e,[i]:a}))};return(0,b.jsx)(o,{...e,...t,onChange:r})},w=()=>(0,b.jsx)(C,{smsAlerts:!0,phone:`99005566`}),T=()=>(0,b.jsx)(C,{smsAlerts:!0,phone:`99005566`,emailAlerts:!0,email:`mathias@brann.no`}),E=({title:e=`Aktør`})=>{let[t,r]=(0,y.useState)(!1),i=()=>{r(e=>!e)};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(n,{onClick:i,children:`Åpne modal`}),(0,b.jsxs)(p,{"aria-label":e,open:t,onClose:i,children:[(0,b.jsx)(_,{title:e,children:(0,b.jsx)(u,{children:(0,b.jsx)(f,{id:`bb`,icon:{name:`Bergen Bar`,type:`company`},title:`Bergen Bar`,description:`Org. nr. XXX XXX XXX`})})}),(0,b.jsxs)(v,{children:[(0,b.jsx)(T,{}),(0,b.jsxs)(c,{children:[(0,b.jsx)(n,{onClick:i,children:`Lagre og avslutt`}),(0,b.jsx)(n,{onClick:i,variant:`outline`,children:`Avbryt`})]})]})]})]})},C.__docgenInfo={description:``,methods:[],displayName:`Controlled`,props:{phone:{required:!1,tsType:{name:`string`},description:``},phoneLabel:{required:!1,tsType:{name:`string`},description:``},email:{required:!1,tsType:{name:`string`},description:``},emailLabel:{required:!1,tsType:{name:`string`},description:``},smsAlerts:{required:!1,tsType:{name:`boolean`},description:``},emailAlerts:{required:!1,tsType:{name:`boolean`},description:``},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(e: ChangeEvent<HTMLInputElement>) => void`,signature:{arguments:[{type:{name:`ChangeEvent`,elements:[{name:`HTMLInputElement`}],raw:`ChangeEvent<HTMLInputElement>`},name:`e`}],return:{name:`void`}}},description:``}}},w.__docgenInfo={description:``,methods:[],displayName:`SmsAlerts`},T.__docgenInfo={description:``,methods:[],displayName:`SmsAndEmailAlerts`},E.__docgenInfo={description:``,methods:[],displayName:`AccountNotificationsModal`,props:{title:{defaultValue:{value:`'Aktør'`,computed:!1},required:!1}}},D=[`Default`,`Controlled`,`SmsAlerts`,`SmsAndEmailAlerts`,`AccountNotificationsModal`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(args: AccountNotificationSettingsProps) => {
  const [formData, setFormData] = useState({
    ...args
  });
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      type,
      checked,
      name,
      value
    } = e.target;
    if (type === 'checkbox') {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: checked
        };
      });
    } else {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: value
        };
      });
    }
  };
  return <AccountNotificationSettings {...args} {...formData} onChange={onChange} />;
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => {
  return <Controlled smsAlerts={true} phone="99005566" />;
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => {
  return <Controlled smsAlerts={true} phone="99005566" emailAlerts={true} email="mathias@brann.no" />;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`({
  title = 'Aktør'
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Åpne modal</Button>
      <ModalBase aria-label={title} open={open} onClose={onToggle}>
        <ModalHeader title={title}>
          <List>
            <SettingsItem id="bb" icon={{
            name: 'Bergen Bar',
            type: 'company'
          }} title="Bergen Bar" description="Org. nr. XXX XXX XXX" />
          </List>
        </ModalHeader>
        <ModalBody>
          <SmsAndEmailAlerts />
          <ButtonGroup>
            <Button onClick={onToggle}>Lagre og avslutt</Button>
            <Button onClick={onToggle} variant="outline">
              Avbryt
            </Button>
          </ButtonGroup>
        </ModalBody>
      </ModalBase>
    </>;
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as AccountNotificationsModal,C as Controlled,S as Default,w as SmsAlerts,T as SmsAndEmailAlerts,D as __namedExportsOrder,x as default};