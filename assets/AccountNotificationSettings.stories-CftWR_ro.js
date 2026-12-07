var f=Object.defineProperty;var r=(e,a)=>f(e,"name",{value:a,configurable:!0});import{aa as S,a7 as t,c as d}from"./iframe-BNOeOh78.js";import{A}from"./AccountNotificationSettings-4jmcZxva.js";import{M as C,b as X,a as v}from"./ModalBody-D3JsUT3Y.js";import{L as j}from"./List-Cw-tbkcl.js";import{S as b}from"./SettingsItem-HL-i1blS.js";import{B as k}from"./ButtonGroup-D2gCAdmZ.js";import"./preload-helper-Cc2_yIPf.js";import"./Fieldset-DNLcCgze.js";import"./Switch-cLwQQ6no.js";import"./Field-CM0Dczib.js";import"./Input-CSo2fHRf.js";import"./Label-CwC2S4wO.js";import"./TextField-Dk-bjCOe.js";import"./FieldBase-BIsakKL-.js";import"./Typography-BLs5c8nR.js";import"./useHighlightedText-CsaUQIH0.js";import"./Section-CbSifW_U.js";import"./Flex-CL8_e7DT.js";import"./Avatar-BPO6N3F-.js";import"./AvatarGroup-DNmjudL0.js";import"./Heading-BErIlZmX.js";import"./ListItem-DgO7G_hM.js";import"./Badge-hfPD6Vnd.js";import"./Tooltip-BlAwg2U9.js";import"./ChevronUp-CtUsy1Od.js";import"./ChevronDown-zL1wx2Nt.js";import"./ChevronRight-BCM_Z1ra.js";import"./SettingsItemBase-d2dhZoiN.js";import"./ItemMedia-S1NQe1f5.js";import"./ItemBase-Cw1k7C0r.js";import"./ItemLink-D7hiCXhF.js";import"./ItemControls-Dx3dH7IQ.js";import"./SettingsModal-Du9L-79c.js";import"./ButtonLabel-zFWMLVEb.js";const mt={title:"Account/AccountNotificationSettings",component:A,tags:["autodocs"],parameters:{}},m={args:{}},o=r(e=>{const[a,i]=S.useState({...e}),n=r(p=>{const{type:h,checked:B,name:g,value:x}=p.target;i(h==="checkbox"?u=>({...u,[g]:B}):u=>({...u,[g]:x}))},"onChange");return t.jsx(A,{...e,...a,onChange:n})},"Controlled"),c=r(()=>t.jsx(o,{smsAlerts:!0,phone:"99005566"}),"SmsAlerts"),s=r(()=>t.jsx(o,{smsAlerts:!0,phone:"99005566",emailAlerts:!0,email:"mathias@brann.no"}),"SmsAndEmailAlerts"),l=r(({title:e="Aktør"})=>{const[a,i]=S.useState(!1),n=r(()=>{i(p=>!p)},"onToggle");return t.jsxs(t.Fragment,{children:[t.jsx(d,{onClick:n,children:"Åpne modal"}),t.jsxs(C,{"aria-label":e,open:a,onClose:n,children:[t.jsx(X,{title:e,children:t.jsx(j,{children:t.jsx(b,{id:"bb",icon:{name:"Bergen Bar",type:"company"},title:"Bergen Bar",description:"Org. nr. XXX XXX XXX"})})}),t.jsxs(v,{children:[t.jsx(s,{}),t.jsxs(k,{children:[t.jsx(d,{onClick:n,children:"Lagre og avslutt"}),t.jsx(d,{onClick:n,variant:"outline",children:"Avbryt"})]})]})]})]})},"AccountNotificationsModal"),ct=["Default","Controlled","SmsAlerts","SmsAndEmailAlerts","AccountNotificationsModal"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...m.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: AccountNotificationSettingsProps) => {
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
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  return <Controlled smsAlerts={true} phone="99005566" />;
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  return <Controlled smsAlerts={true} phone="99005566" emailAlerts={true} email="mathias@brann.no" />;
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`({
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
}`,...l.parameters?.docs?.source}}};export{l as AccountNotificationsModal,o as Controlled,m as Default,c as SmsAlerts,s as SmsAndEmailAlerts,ct as __namedExportsOrder,mt as default};
