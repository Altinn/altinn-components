import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bt as t,Gt as n,Kt as r,Ut as i,Vt as a,on as o,qt as s}from"./iframe-DOKdghws.js";import{n as c,r as l,t as u}from"./Banner.stories-Dmnq0zB0.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(i,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`the-banner`,children:`The Banner`}),`
`,(0,p.jsxs)(n.p,{children:[`A `,(0,p.jsx)(n.code,{children:`Banner`}),` is a component designed to display important information or announcements to users. It’s commonly used to highlight updates, promotions, or specific notices, such as a Beta Banner to inform users about ongoing changes or testing phases.`]}),`
`,(0,p.jsx)(n.h2,{id:`usage`,children:`Usage`}),`
`,(0,p.jsxs)(n.p,{children:[`The `,(0,p.jsx)(n.code,{children:`Banner`}),` can be used to convey various types of messages, but the component itself is confined to presenting the message.
Any parent component or consumer of the `,(0,p.jsx)(n.code,{children:`Banner`}),` should handle the logic for when and how to display it, e.g. text and color, depending on the context.`]}),`
`,(0,p.jsx)(a,{of:c}),`
`,(0,p.jsx)(n.h3,{id:`real-usage-example-of-a-beta-banner-in-arbeidsflate`,children:`Real usage example of a Beta Banner in Arbeidsflate:`}),`
`,(0,p.jsx)(n.pre,{children:(0,p.jsx)(n.code,{className:`language-jsx`,children:`import { useState } from "react";
import { Banner } from "./Banner";

const BETA_BANNER_KEY = "arbeidsflate:show_beta_banner";

export const BetaBanner = () => {
  const isPreviouslyDismissed =
    localStorage.getItem(BETA_BANNER_KEY) === "true";
  const [showBetaBanner, setShowBetaBanner] = useState(!isPreviouslyDismissed);

  const handleClose = () => {
    setShowBetaBanner(false);
    localStorage.setItem(BETA_BANNER_KEY, "true");
  };

  if (!showBetaBanner) return null;

  return (
    <Banner
      onClose={handleClose}
      closeTitle="close"
      title="This is a beta version of Arbeidsflate. We are continuously working on improvements and new features. Please report any issues you encounter."
      color="warning"
    />
  );
};
`})}),`
`,(0,p.jsx)(n.h2,{id:`props`,children:`Props`}),`
`,(0,p.jsx)(t,{})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),r(),n(),l()})))()}m();export{f as default};