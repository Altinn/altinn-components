var B=Object.defineProperty;var n=(t,s)=>B(t,"name",{value:s,configurable:!0});import{ab as f,a8 as e,c as u}from"./iframe-5yZXLsCU.js";import{A as h}from"./AccountNotificationSettings-BbQnT578.js";import{M as x,b as C,a as v}from"./ModalBody-C80FUd2g.js";import{L as b}from"./List-DDIB6PLQ.js";import{S as X}from"./SettingsItem-B4uKtobg.js";import{B as M}from"./ButtonGroup-C7zQTMQe.js";import"./preload-helper-Cc2_yIPf.js";import"./Fieldset-CJzyKzmy.js";import"./Switch-DMJhoRiZ.js";import"./Field-BCofbOvq.js";import"./Input-DbnvT-KQ.js";import"./Label-C__9-rRv.js";import"./TextField-B5yCfjcn.js";import"./FieldBase-CZgeNdkP.js";import"./Typography-biBoiuDU.js";import"./useHighlightedText-B44OQ3yR.js";import"./Section-BymQuMuL.js";import"./Flex-BeCcJi57.js";import"./Avatar-NMm3MqV9.js";import"./AvatarGroup-CQjVLjEX.js";import"./Heading-Dn2N-Adq.js";import"./ListItem-BmPo1MrQ.js";import"./Badge-DEzNzXo_.js";import"./Tooltip-gglAaqp1.js";import"./ChevronUp-DNwqi_Ah.js";import"./ChevronDown-DLvSej3E.js";import"./ChevronRight-C4lcAH7c.js";import"./SettingsItemBase-UueuetE8.js";import"./ItemMedia-Cdo595oZ.js";import"./ItemBase-CONKZxyd.js";import"./ItemLink-BR5JtAxg.js";import"./ItemControls-CKgypSVU.js";import"./SettingsModal-DsSqHOHh.js";import"./ButtonLabel-C5RzR53x.js";const me={title:"Account/AccountNotificationSettings",component:h,tags:["autodocs"],parameters:{}},p={args:{}},r=n(t=>{const[s,l]=f.useState({...t}),o=n(c=>{const{type:A,checked:S,name:g,value:y}=c.target;l(A==="checkbox"?d=>({...d,[g]:S}):d=>({...d,[g]:y}))},"onChange");return e.jsx(h,{...t,...s,onChange:o})},"Controlled"),i=n(()=>e.jsx(r,{smsAlerts:!0,phone:"99005566"}),"SmsAlerts"),a=n(()=>e.jsx(r,{smsAlerts:!0,phone:"99005566",emailAlerts:!0,email:"mathias@brann.no"}),"SmsAndEmailAlerts"),m=n(({title:t="Aktør"})=>{const[s,l]=f.useState(!1),o=n(()=>{l(c=>!c)},"onToggle");return e.jsxs(e.Fragment,{children:[e.jsx(u,{onClick:o,children:"Åpne modal"}),e.jsxs(x,{"aria-label":t,open:s,onClose:o,children:[e.jsx(C,{title:t,children:e.jsx(b,{children:e.jsx(X,{id:"bb",icon:{name:"Bergen Bar",type:"company"},title:"Bergen Bar",description:"Org. nr. XXX XXX XXX"})})}),e.jsxs(v,{children:[e.jsx(a,{}),e.jsxs(M,{children:[e.jsx(u,{onClick:o,children:"Lagre og avslutt"}),e.jsx(u,{onClick:o,variant:"outline",children:"Avbryt"})]})]})]})]})},"AccountNotificationsModal");r.__docgenInfo={description:"",methods:[],displayName:"Controlled",props:{phone:{required:!1,tsType:{name:"string"},description:""},phoneLabel:{required:!1,tsType:{name:"string"},description:""},email:{required:!1,tsType:{name:"string"},description:""},emailLabel:{required:!1,tsType:{name:"string"},description:""},smsAlerts:{required:!1,tsType:{name:"boolean"},description:""},emailAlerts:{required:!1,tsType:{name:"boolean"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: ChangeEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ChangeEvent",elements:[{name:"HTMLInputElement"}],raw:"ChangeEvent<HTMLInputElement>"},name:"e"}],return:{name:"void"}}},description:""}}};i.__docgenInfo={description:"",methods:[],displayName:"SmsAlerts"};a.__docgenInfo={description:"",methods:[],displayName:"SmsAndEmailAlerts"};m.__docgenInfo={description:"",methods:[],displayName:"AccountNotificationsModal",props:{title:{defaultValue:{value:"'Aktør'",computed:!1},required:!1}}};const le=["Default","Controlled","SmsAlerts","SmsAndEmailAlerts","AccountNotificationsModal"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
