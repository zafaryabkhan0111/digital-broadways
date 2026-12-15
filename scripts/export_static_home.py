import json
import re
import sys
import urllib.request

from bs4 import BeautifulSoup

SRC, OUT, SITE = sys.argv[1], sys.argv[2], sys.argv[3].rstrip("/")
LOCAL = {"/": "index.html", "/services": "services.html", "/solutions": "solutions.html",
         "/industries": "industries.html", "/about": "about.html", "/blog": "blog.html",
         "/projects": "projects.html", "/contact": "contact.html"}
for kind, prefix in (("services", "service"), ("industries", "industry"), ("blog", "blog")):
    for item in json.load(urllib.request.urlopen(f"https://digital-broadways.vercel.app//api/{kind}")):
        LOCAL[f"/{kind}/{item['slug']}"] = f"{prefix}-{item['slug']}.html"


def link(href):
    rest, _, frag = href.partition("#")
    path, _, query = rest.partition("?")
    if path in LOCAL:
        return LOCAL[path] + ("?" + query if query else "") + ("#" + frag if frag else "")
    return SITE + href


soup = BeautifulSoup(open(SRC, encoding="utf-8").read(), "html.parser")

for s in soup.find_all("script"):
    if s.get("type") != "application/ld+json":
        s.decompose()
for sel in ['[data-testid="chatbot-launcher"]', '[data-testid="chatbot-window"]', '[data-testid="whatsapp-click-to-chat"]']:
    for el in soup.select(sel):
        el.decompose()
root = soup.find(id="root")
for sib in list(root.find_next_siblings()):
    sib.decompose()

for a in soup.find_all("a", href=True):
    if a["href"].startswith("/"):
        a["href"] = link(a["href"])
for link in soup.find_all("link", href=True):
    if link["href"].startswith("/"):
        link["href"] = SITE + link["href"]

CONTACT_JS = r"""
(function(){
  var f=document.querySelector('[data-testid="contact-form"]'); if(!f) return;
  var box=document.getElementById('static-form-msg');
  function g(id){var el=document.getElementById(id); return el?el.value.trim():'';}
  function show(t,bad){box.hidden=false; box.textContent=t; box.style.color=bad?'#fca5a5':'#6ee7b7';}
  function done(t){f.innerHTML='<div style="padding:3rem 0;text-align:center"><h2 class="font-display text-2xl font-semibold text-white">Thank you!</h2><p class="mt-3 text-ice">'+t+'</p></div>';}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d={name:g('c-name'),business_name:g('c-biz'),email:g('c-email'),phone:g('c-phone'),industry:g('c-industry'),service:g('c-service'),budget:g('c-budget'),message:g('c-msg'),source:'website'};
    var err=[], dg=d.phone.replace(/\D/g,'').replace(/^00/,'');
    if(d.name.length<2) err.push('your full name');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) err.push('a valid email');
    if(dg.length<10||dg.length>15) err.push('a phone number with country code');
    if(!d.industry) err.push('your industry');
    if(!d.service) err.push('the service you need');
    if(d.message.length<10) err.push('a short project description');
    if(err.length){show('Please add '+err.join(', ')+'.',true); return;}
    var btn=f.querySelector('[type=submit]'); btn.disabled=true; btn.textContent='Sending…';
    fetch(DB_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
      .then(function(r){
        if(r.ok||r.status===409){done('Your enquiry has been received. Our team will get back to you within one business day.'); return;}
        return r.json().then(function(j){var x=j&&j.detail; show(typeof x==='string'?x:(Array.isArray(x)&&x[0]&&x[0].msg)||'Please check your details and try again.',true); btn.disabled=false; btn.textContent='Send Enquiry';});
      })
      .catch(function(){
        var body='Name: '+d.name+'\nBusiness: '+d.business_name+'\nEmail: '+d.email+'\nPhone: '+d.phone+'\nIndustry: '+d.industry+'\nService: '+d.service+'\nBudget: '+d.budget+'\n\n'+d.message;
        window.location.href='mailto:'+DB_MAIL+'?subject='+encodeURIComponent('Project enquiry from '+d.name)+'&body='+encodeURIComponent(body);
        done('We could not reach our server, so your email app has opened with your enquiry filled in — just press send.');
      });
  });
})();
"""

faqs = json.load(urllib.request.urlopen("https://digital-broadways.vercel.app/api/faqs"))
faq_list = soup.select_one('[data-testid="faq-list"]')
if faq_list:
    faq_list.clear()
    for i, f in enumerate(faqs):
        d = soup.new_tag("details", attrs={"class": "card-line faq-static", "data-testid": f"faq-item-{i + 1}"})
        if i == 0:
            d["open"] = ""
        sm = soup.new_tag("summary", attrs={"class": "font-display text-[15px] font-semibold text-white sm:text-base"})
        sm.string = f["q"]
        p = soup.new_tag("p", attrs={"class": "px-6 pb-6 text-sm leading-relaxed text-ice"})
        p.string = f["a"]
        d.append(sm)
        d.append(p)
        faq_list.append(d)

nav = soup.select_one("header nav")
menu = soup.new_tag("div", attrs={"id": "static-mobile-menu", "class": "lg:hidden border-t border-line/50", "hidden": ""})
ul = soup.new_tag("ul", attrs={"class": "container-x flex flex-col gap-1 py-4"})
for label, path in [("Home", "/"), ("Services", "/services"), ("Solutions", "/solutions"), ("Industries", "/industries"),
                    ("Projects", "/projects"), ("About", "/about"), ("Blog", "/blog"), ("Contact", "/contact")]:
    li = soup.new_tag("li")
    a = soup.new_tag("a", href=link(path), attrs={"class": "block rounded-xl px-4 py-3 text-base font-medium text-ice"})
    a.string = label
    li.append(a)
    ul.append(li)
menu.append(ul)
nav.insert_after(menu)

style = soup.new_tag("style")
style.string = """
[style*="opacity: 0"]{opacity:1!important;transform:none!important}
header.fixed{background:rgba(8,13,27,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-bottom:1px solid rgba(38,51,74,.6)}
.faq-static{overflow:hidden}
.faq-static summary{list-style:none;cursor:pointer;padding:1.25rem 1.5rem;display:flex;justify-content:space-between;gap:1rem}
.faq-static summary::-webkit-details-marker{display:none}
.faq-static summary::after{content:"+";color:#38BDF8;font-size:1.25rem;line-height:1;transition:transform .3s}
.faq-static[open]{border-color:rgba(56,189,248,.4)}
.faq-static[open] summary::after{transform:rotate(45deg)}
"""
soup.head.append(style)

script = soup.new_tag("script")
script.string = """
document.querySelector('[data-testid="nav-mobile-toggle"]')?.addEventListener('click',function(){
  var m=document.getElementById('static-mobile-menu'); if(m.hasAttribute('hidden')) m.removeAttribute('hidden'); else m.setAttribute('hidden','');
});
"""
soup.body.append(script)

form = soup.select_one('[data-testid="contact-form"]')
if form:
    settings = json.load(urllib.request.urlopen("https://digital-broadways.vercel.app/api/settings"))
    msg = soup.new_tag("p", attrs={"id": "static-form-msg", "class": "mt-5 text-sm", "hidden": ""})
    form.append(msg)
    form_js = soup.new_tag("script")
    form_js.string = ("var DB_API=%s, DB_MAIL=%s;" % (json.dumps(SITE + "/api/leads"), json.dumps(settings.get("email", "")))) + CONTACT_JS
    soup.body.append(form_js)

html = str(soup)
html = re.sub(r"\n\s*\n+", "\n", html)
open(OUT, "w", encoding="utf-8").write("<!doctype html>\n" + html if not html.lower().startswith("<!doctype") else html)
print("written", OUT, len(html), "chars; faqs:", len(faqs))
