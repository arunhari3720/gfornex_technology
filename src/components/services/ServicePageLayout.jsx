import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb, Button, Collapse } from 'antd';
import { ArrowRightOutlined, CheckCircleOutlined, CodeOutlined, FundProjectionScreenOutlined, SearchOutlined, MobileOutlined, ApiOutlined, ShoppingCartOutlined, EnvironmentOutlined, AppstoreOutlined } from '@ant-design/icons';
import { bySlug } from '../../data/services';
import './service-pages.css';

const icons = { CodeOutlined, FundProjectionScreenOutlined, SearchOutlined, MobileOutlined, ApiOutlined, ShoppingCartOutlined, EnvironmentOutlined, AppstoreOutlined };
export function ServiceIcon({ service, ...props }) {
  const Icon = icons[service.icon] || CodeOutlined;
  return <Icon {...props} />;
}
const base = 'https://gfornex.com';
function useServiceSeo(service) {
  useEffect(() => {
    const url = base + '/services/' + service.slug;
    document.title = service.metaTitle;
    function setMeta(name, value, property = false) {
      const attr = property ? 'property' : 'name';
      let node = document.head.querySelector('meta[' + attr + '="' + name + '"]');
      if (!node) { node = document.createElement('meta'); node.setAttribute(attr, name); document.head.append(node); }
      node.content = value;
    }
    setMeta('description', service.description);
    setMeta('og:title', service.metaTitle, true);
    setMeta('og:description', service.description, true);
    setMeta('og:url', url, true);
    let canonical = document.head.querySelector('link[rel=canonical]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
    canonical.href = url;
    let schema = document.getElementById('gfornex-service-schema');
    if (!schema) { schema = document.createElement('script'); schema.type = 'application/ld+json'; schema.id = 'gfornex-service-schema'; document.head.append(schema); }
    schema.textContent = JSON.stringify({ '@context':'https://schema.org','@graph':[
      { '@type':'Service', name:service.name, serviceType:service.name, url, description:service.description, provider:{'@type':'Organization',name:'Gfornex Technologies',url:base}, areaServed:{'@type':'City',name:'Madurai'} },
      { '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem',position:1,name:'Home',item:base+'/' },{'@type':'ListItem',position:2,name:'Services',item:base+'/services'},{'@type':'ListItem',position:3,name:service.name,item:url}] }
    ] });
    return () => { schema.remove(); };
  }, [service]);
}

function ServiceArtwork({ service }) {
  return <div className="svc-art" aria-hidden="true">
    <div className="svc-art-grid" />
    <div className="svc-orbit svc-orbit-a"/><div className="svc-orbit svc-orbit-b"/>
    <div className="svc-art-top"><span className="svc-dot"/><span>GFORNEX / {service.name.toUpperCase()}</span></div>
    <div className="svc-art-center"><div className="svc-art-icon"><ServiceIcon service={service}/></div></div>
    <div className="svc-art-card svc-art-card-left"><div className="svc-mini-icon"><CheckCircleOutlined/></div><div><span>Focus</span><strong>{service.features[0][0]}</strong></div></div>
    <div className="svc-art-card svc-art-card-right"><div className="svc-mini-icon"><ArrowRightOutlined/></div><div><span>Delivery</span><strong>{service.steps[3][0]}</strong></div></div>
    <div className="svc-art-bottom">{service.tools.slice(0,3).map(tool=><span key={tool}>{tool}</span>)}</div>
  </div>;
}

export default function ServicePageLayout({ service, contactHref = 'https://gfornex.com/contact', phone = '+917397052527' }) {
  useServiceSeo(service);
  return <main className="gfornex-services">
    <div className="svc-shell">
      <Breadcrumb className="svc-breadcrumb" items={[{title:<a href="https://gfornex.com/">Home</a>},{title:<Link to="/services">Services</Link>},{title:service.name}]}/>
      <section className="svc-hero svc-reveal">
        <div>
          <div className="svc-eyebrow"><span className="svc-dot"/> {service.label}</div>
          <h1>{service.title}<span>.</span></h1>
          <p className="svc-lead">{service.intro}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Button type="primary" size="large" href={contactHref}>Discuss your project <ArrowRightOutlined/></Button>
            <Button size="large" href={'tel:'+phone}>Call us</Button>
          </div>
        </div>
        <ServiceArtwork service={service}/>
      </section>
      <section className="svc-section" id="capabilities">
        <div className="svc-section-head"><h2>What we can build for you.</h2><p>Practical services designed around your goals, audience and business requirements.</p></div>
        <div className="grid sm:grid-cols-2 gap-4">
          {service.features.map(([title,desc],i)=><article className="svc-feature" key={title}><span className="svc-feature-number">0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowRightOutlined className="svc-feature-arrow"/></article>)}
        </div>
      </section>
      <section className="svc-section svc-split">
        <div><div className="svc-eyebrow">Built around your business</div><h2>Good technology.<br/>Clear outcomes.</h2></div>
        <div className="svc-benefits">{service.benefits.map(item=><div key={item}><CheckCircleOutlined/><p>{item}</p></div>)}</div>
      </section>
      <section className="svc-section">
        <div className="svc-section-head"><h2>From idea to delivery.</h2><p>Our approach is collaborative, practical and transparent.</p></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{service.steps.map(([title,desc],i)=><article className="svc-step" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>
      <section className="svc-section svc-tech">
        <div><h2>Tools and technologies.</h2><p>Selected according to your project's requirements.</p></div>
        <div className="flex flex-wrap gap-2">{service.tools.map(tool=><span className="svc-tech-pill" key={tool}>{tool}</span>)}</div>
      </section>
      <section className="svc-section svc-faq">
        <div><div className="svc-eyebrow">Questions, answered</div><h2>Before we get started.</h2></div>
        <Collapse bordered={false} items={service.faqs.map(([q,a],i)=>({key:String(i),label:<h3 className="svc-question">{q}</h3>,children:<p className="svc-answer">{a}</p>}))}/>
      </section>
      <section className="svc-section">
        <div className="svc-section-head"><h2>Explore related services.</h2></div>
        <div className="grid sm:grid-cols-3 gap-3">{service.related.map(slug=>{const related=bySlug[slug];return <Link className="svc-related" key={slug} to={'/services/'+slug}><ServiceIcon service={related}/><h3>{related.name}</h3><ArrowRightOutlined/></Link>;})}</div>
      </section>
      <section className="svc-cta"><div><h2>Let's build what's next.</h2><p>Tell us what your business needs. We'll help you find the right digital solution.</p></div><Button type="primary" size="large" href={contactHref}>Start a conversation <ArrowRightOutlined/></Button></section>
    </div>
  </main>;
}
