var B=Object.defineProperty;var n=(t,s)=>B(t,"name",{value:s,configurable:!0});import{ab as f,a8 as e,c as u}from"./iframe-CXSTY4GO.js";import{A as h}from"./AccountNotificationSettings-CNe_5jsL.js";import{M as x,b as C,a as v}from"./ModalBody-Bzhgt0oD.js";import{L as b}from"./List-Df7xrbxq.js";import{S as X}from"./SettingsItem-D0inTHYj.js";import{B as M}from"./ButtonGroup-D5c3OPgb.js";import"./preload-helper-Cc2_yIPf.js";import"./Fieldset-CP3pr826.js";import"./Switch-BSHkAB2m.js";import"./Field-CSEXIIXk.js";import"./Input-D70xpeYy.js";import"./Label-Dm5t9MNB.js";import"./TextField-DpZZ7b5C.js";import"./FieldBase-CVemBh0X.js";import"./Typography-Domm4JoP.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./Section-UjCOGCi1.js";import"./Flex-SE6cyl0R.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./Heading-J3v0ddBB.js";import"./ListItem-BU5wfQiz.js";import"./Badge-BUHgBHff.js";import"./Tooltip-jIhXyOsp.js";import"./ChevronUp-DzEnaFut.js";import"./ChevronDown-D_S8fS_S.js";import"./ChevronRight-DNV60ifM.js";import"./SettingsItemBase-Bccl9S2r.js";import"./ItemMedia-DZQpd6Zi.js";import"./ItemBase-CTxwLC9L.js";import"./ItemLink-V23lxbNF.js";import"./ItemControls-C-u8W0D8.js";import"./SettingsModal-Di0sJQ00.js";import"./ButtonLabel-Oikrs9cn.js";const me={title:"Account/AccountNotificationSettings",component:h,tags:["autodocs"],parameters:{}},p={args:{}},r=n(t=>{const[s,l]=f.useState({...t}),o=n(c=>{const{type:A,checked:S,name:g,value:y}=c.target;l(A==="checkbox"?d=>({...d,[g]:S}):d=>({...d,[g]:y}))},"onChange");return e.jsx(h,{...t,...s,onChange:o})},"Controlled"),i=n(()=>e.jsx(r,{smsAlerts:!0,phone:"99005566"}),"SmsAlerts"),a=n(()=>e.jsx(r,{smsAlerts:!0,phone:"99005566",emailAlerts:!0,email:"mathias@brann.no"}),"SmsAndEmailAlerts"),m=n(({title:t="Aktør"})=>{const[s,l]=f.useState(!1),o=n(()=>{l(c=>!c)},"onToggle");return e.jsxs(e.Fragment,{children:[e.jsx(u,{onClick:o,children:"Åpne modal"}),e.jsxs(x,{"aria-label":t,open:s,onClose:o,children:[e.jsx(C,{title:t,children:e.jsx(b,{children:e.jsx(X,{id:"bb",icon:{name:"Bergen Bar",type:"company"},title:"Bergen Bar",description:"Org. nr. XXX XXX XXX"})})}),e.jsxs(v,{children:[e.jsx(a,{}),e.jsxs(M,{children:[e.jsx(u,{onClick:o,children:"Lagre og avslutt"}),e.jsx(u,{onClick:o,variant:"outline",children:"Avbryt"})]})]})]})]})},"AccountNotificationsModal");r.__docgenInfo={description:"",methods:[],displayName:"Controlled",props:{phone:{required:!1,tsType:{name:"string"},description:""},phoneLabel:{required:!1,tsType:{name:"string"},description:""},email:{required:!1,tsType:{name:"string"},description:""},emailLabel:{required:!1,tsType:{name:"string"},description:""},smsAlerts:{required:!1,tsType:{name:"boolean"},description:""},emailAlerts:{required:!1,tsType:{name:"boolean"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: ChangeEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ChangeEvent",elements:[{name:"HTMLInputElement"}],raw:"ChangeEvent<HTMLInputElement>"},name:"e"}],return:{name:"void"}}},description:""}}};i.__docgenInfo={description:"",methods:[],displayName:"SmsAlerts"};a.__docgenInfo={description:"",methods:[],displayName:"SmsAndEmailAlerts"};m.__docgenInfo={description:"",methods:[],displayName:"AccountNotificationsModal",props:{title:{defaultValue:{value:"'Aktør'",computed:!1},required:!1}}};const le=["Default","Controlled","SmsAlerts","SmsAndEmailAlerts","AccountNotificationsModal"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...p.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: AccountNotificationSettingsProps) => {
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
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => {
  return <Controlled smsAlerts={true} phone="99005566" />;
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
  return <Controlled smsAlerts={true} phone="99005566" emailAlerts={true} email="mathias@brann.no" />;
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`({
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
}`,...m.parameters?.docs?.source}}};export{m as AccountNotificationsModal,r as Controlled,p as Default,i as SmsAlerts,a as SmsAndEmailAlerts,le as __namedExportsOrder,me as default};
