import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Nt as t,Pt as n,n as r,on as i,r as a}from"./iframe-DOKdghws.js";import{n as o,t as s}from"./Fieldset-D2KLPlAu.js";import{n as c,t as l}from"./TextareaField-Du9rg9nm.js";import{n as u,t as d}from"./Radio-BjN1HYOZ.js";import{n as f,t as p}from"./Checkbox-CyE1CSrG.js";import{n as m,t as h}from"./Switch-DpA3X7-s.js";import{n as g,t as _}from"./TextField-CKNk03u_.js";import{n as v,t as y}from"./SelectField-BsDzc3My.js";var b,x,S,C,w;function T(){return(T=e((()=>{n(),a(),f(),o(),u(),v(),m(),g(),c(),b=i(),x={title:`Forms`,parameters:{},args:{}},S=[`xs`,`sm`,`md`,`lg`],C=()=>(0,b.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,rowGap:`1em`},children:S.map(e=>(0,b.jsxs)(s,{size:e,children:[(0,b.jsxs)(`div`,{style:{display:`flex`,alignItems:`end`,columnGap:`.5em`},children:[(0,b.jsx)(_,{placeholder:`Size:`+e,size:e,label:`text`}),(0,b.jsxs)(y,{size:e,label:`select`,children:[(0,b.jsx)(`option`,{value:`1`,children:`Option 1`}),(0,b.jsx)(`option`,{value:`2`,children:`Option 2`})]}),(0,b.jsx)(r,{children:`Button`}),(0,b.jsxs)(r,{size:e,children:[(0,b.jsx)(`span`,{children:`Button`}),(0,b.jsx)(t,{})]}),(0,b.jsxs)(r,{children:[(0,b.jsx)(t,{}),(0,b.jsx)(`span`,{children:`Button`})]}),(0,b.jsx)(r,{children:(0,b.jsx)(t,{})})]}),(0,b.jsx)(l,{label:`Textarea`,size:e}),(0,b.jsx)(d,{size:e,label:`Radio`}),(0,b.jsx)(p,{size:e,label:`Checkbox`}),(0,b.jsx)(h,{size:e,label:`Switch`}),(0,b.jsxs)(`footer`,{style:{display:`flex`,alignItems:`center`,columnGap:`.5em`},children:[(0,b.jsx)(r,{children:`Primary`}),(0,b.jsx)(r,{variant:`outline`,children:`Secondary`})]})]},e))}),C.__docgenInfo={description:``,methods:[],displayName:`Sizes`},w=[`Sizes`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => {
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    rowGap: '1em'
  }}>
      {sizes.map(size => {
      return <Fieldset key={size} size={size}>
            <div style={{
          display: 'flex',
          alignItems: 'end',
          columnGap: '.5em'
        }}>
              <TextField placeholder={'Size:' + size} size={size} label="text" />
              <SelectField size={size} label="select">
                <option value="1">Option 1</option>
                <option value="2">Option 2</option>
              </SelectField>
              <Button>Button</Button>
              <Button size={size}>
                <span>Button</span>
                <XMarkIcon />
              </Button>
              <Button>
                <XMarkIcon />
                <span>Button</span>
              </Button>
              <Button>
                <XMarkIcon />
              </Button>
            </div>
            <TextareaField label="Textarea" size={size} />
            <Radio size={size} label="Radio" />
            <Checkbox size={size} label="Checkbox" />
            <Switch size={size} label="Switch" />
            <footer style={{
          display: 'flex',
          alignItems: 'center',
          columnGap: '.5em'
        }}>
              <Button>Primary</Button>
              <Button variant="outline">Secondary</Button>
            </footer>
          </Fieldset>;
    })}
    </div>;
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as Sizes,w as __namedExportsOrder,x as default};