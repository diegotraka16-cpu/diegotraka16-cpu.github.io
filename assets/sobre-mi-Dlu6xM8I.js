import{a as p,s as i,c as $,e as _,b as u}from"./index-lSnw-xYN.js";function t({etiqueta:o,datos:s,hueco:e,contacto:a,ancho:c}){let r;if(a){const l=i.contacto.correo,b=u(l),n=i.redes.find(d=>d.texto==="LinkedIn");r=`${$()?`<li>${b}</li>`:""}${n?`<li>${_(n)}</li>`:""}${i.sobre_mi.cv?`<li>${_(i.sobre_mi.cv)}</li>`:""}`}else e?r=`<li><span class="pendiente">${e}</span></li>`:r=s.map(l=>`<li>${l}</li>`).join("");return`<div class="sobre__cuarto${c==="doble"?" sobre__cuarto--doble":""}"><p class="sobre__etiqueta">${o}</p><ul>${r}</ul></div>`}function m(){var e,a;const o=i.sobre_mi,s=p("main","sobre carcasa reticula");return s.innerHTML=`
    <h1 class="solo-lectores">Sobre mí</h1>
    <div class="sobre__fila">
      <div class="sobre__abstract">
        <p class="sobre__etiqueta">Abstract</p>
        <div class="sobre__texto provisional-bloque" title="Borrador: lo corrige Diego">
          ${o.parrafos.map(c=>`<p>${c}</p>`).join("")}
        </div>
      </div>
      ${(e=o.retrato)!=null&&e.hueco?`<figure class="sobre__retrato pieza--hueco"><figcaption class="hueco__texto">${o.retrato.hueco}</figcaption></figure>`:""}
    </div>
    <div class="sobre__fila">${o.ficha.map(t).join("")}</div>
    <div class="sobre__fila provisional-bloque">${o.herramientas.map(t).join("")}</div>
    ${(a=o.mas)!=null&&a.length?`<div class="sobre__fila">${o.mas.map(t).join("")}</div>`:""}`,{nodo:s}}export{m as montarSobreMi};
