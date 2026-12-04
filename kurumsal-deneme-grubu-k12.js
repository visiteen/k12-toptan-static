(function(){
  var MARK='k12-kurumsal-deneme-grubu-ready';
  var NEW_KEY='kurumsal-deneme-grubu';

  var product={"name":"Kurumsal Deneme Grubu","category":"Sınav & Operasyon","tagline":"94 yayınevi · 1.009 deneme · sınıf bazında 1.547 deneme.","summary":"2. sınıftan YKS, MSÜ ve YDT’ye kadar geniş deneme portföyü; sınıf ve seviye bazında kurumsal deneme seti planlama.","features":[["94 yayınevi","Geniş tedarik ağı."],["1.009 deneme","Seviye bazında portföy toplamı."],["1.547 deneme","Sınıf bazındaki toplam."],["Esnek set planı","Kurumun akademik hedefi ve sınav takvimine göre seçim."],["Merkezi operasyon","Sipariş, tedarik ve teslimat takibi."]],"flow":["İhtiyaç","Sınıf / sınav seviyesi","Deneme seçimi","Set ve takvim","Sipariş","Tedarik","Teslimat"],"benefits":["Geniş seçim alanı","Tek muhatap","Yıl boyu deneme planı"],"users":["Okullar","Kurs merkezleri","Zincir okullar","Ölçme-değerlendirme birimleri"],"problems":["Sınırlı yayın seçimi","Dağınık sipariş ve teslimat"],"integrations":[]};

  function updateData(){
    try{
      if(window.K12_PRODUCT_DATA){
        window.K12_PRODUCT_DATA[NEW_KEY]=product;
        window.K12_PRODUCT_DATA.paraf=product; // legacy route compatibility
        if(window.K12_PRODUCT_DATA['deneme-takip'] && Array.isArray(window.K12_PRODUCT_DATA['deneme-takip'].integrations)){
          window.K12_PRODUCT_DATA['deneme-takip'].integrations=
            window.K12_PRODUCT_DATA['deneme-takip'].integrations.map(function(x){
              return x==='Paraf Deneme Grubu'?'Kurumsal Deneme Grubu':x;
            });
        }
      }
      if(typeof recMeta!=='undefined' && recMeta){
        recMeta.paraf=['Kurumsal Deneme Grubu','94 yayınevi, 1.009 deneme ve sınıf bazında 1.547 deneme seçeneği.'];
      }
    }catch(e){}
  }

  function replaceLink(el){
    if(!el) return;
    if(el.getAttribute('data-product')==='paraf'){
      el.setAttribute('data-product',NEW_KEY);
      if(el.tagName==='A') el.setAttribute('href','#product/'+NEW_KEY);
    }
  }

  function updateCatalogAndMenus(root){
    (root||document).querySelectorAll('[data-product="paraf"]').forEach(function(el){
      replaceLink(el);
      var span=el.querySelector('span');
      var h3=el.querySelector('h3');
      if(span && /Paraf Deneme Grubu/i.test(span.textContent)) span.textContent='Kurumsal Deneme Grubu';
      if(h3 && /Paraf Deneme Grubu/i.test(h3.textContent)) h3.textContent='Kurumsal Deneme Grubu';
      if(h3){
        var p=el.querySelector('p');
        if(p && /Deneme tedarikini|Paraf/i.test(p.textContent)){
          p.textContent='94 yayınevi, 1.009 deneme ve sınıf bazında 1.547 deneme seçeneğini tek portföyde yönetin.';
        }
      }
    });

    (root||document).querySelectorAll('a[href="#product/paraf"]').forEach(function(a){
      a.setAttribute('href','#product/'+NEW_KEY);
      a.setAttribute('data-product',NEW_KEY);
      if(/Paraf Deneme Grubu/i.test(a.textContent)) a.textContent='Kurumsal Deneme Grubu';
    });
  }

  function updatePublisherCard(){
    var section=document.getElementById('publishers');
    if(!section) return;
    var card=section.querySelector('[data-product="paraf"]') || section.querySelector('[data-product="'+NEW_KEY+'"]');
    if(!card) return;
    replaceLink(card);
    var article=card.querySelector('article');
    if(!article) return;
    var h3=article.querySelector('h3');
    var p=article.querySelector('p');
    var terms=article.querySelector('.terms');
    if(h3) h3.textContent='Kurumsal Deneme Grubu';
    if(p) p.textContent='94 yayınevi, 1.009 deneme ve sınıf bazında 1.547 deneme seçeneği.';
    if(terms && !terms.classList.contains('k12-deneme-stats')){
      terms.innerHTML='<span class="k12-deneme-stat"><b>94</b> Yayınevi</span><span class="k12-deneme-stat"><b>1.009</b> Deneme</span><span class="k12-deneme-stat"><b>1.547</b> Sınıf bazında</span>';
      terms.classList.add('k12-deneme-stats');
    }
  }

  function updateVisibleText(){
    document.querySelectorAll('a,span,h3,strong').forEach(function(el){
      var t=el.textContent.trim();
      if(t==='Paraf Deneme Grubu Bölge Bayiliği' || t==='Paraf Deneme Grubu'){
        if(el.textContent!=='Kurumsal Deneme Grubu') el.textContent='Kurumsal Deneme Grubu';
      }
    });
  }

  function handleLegacyHash(){
    if(location.hash==='#product/paraf'){
      history.replaceState(null,'','#product/'+NEW_KEY);
      if(typeof renderProduct==='function') renderProduct(NEW_KEY);
    }
  }

  function style(){
    if(document.getElementById('k12-deneme-group-style')) return;
    var s=document.createElement('style');
    s.id='k12-deneme-group-style';
    s.textContent='.k12-deneme-stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px!important;border-top:1px solid rgba(153,27,27,.14);padding-top:14px!important}.k12-deneme-stat{display:block;font-size:9px;line-height:1.25;color:#8f3438}.k12-deneme-stat b{display:block;font-size:20px;line-height:1;color:#991b1b;margin-bottom:4px}@media(max-width:700px){.k12-deneme-stats{grid-template-columns:1fr 1fr 1fr}.k12-deneme-stat b{font-size:17px}}';
    document.head.appendChild(s);
  }

  function refresh(){
    updateData();
    updateCatalogAndMenus(document);
    updatePublisherCard();
    updateVisibleText();
    handleLegacyHash();
  }

  function init(){
    style();
    refresh();
    if(!document.getElementById(MARK)){
      var m=document.createElement('span');m.id=MARK;m.hidden=true;document.body.appendChild(m);
    }
    window.addEventListener('hashchange',function(){
      handleLegacyHash();
      if(location.hash==='#product/'+NEW_KEY && typeof renderProduct==='function'){
        setTimeout(function(){renderProduct(NEW_KEY);},0);
      }
    });
  }

  var tries=0;
  var timer=setInterval(function(){
    tries++;
    if(window.K12_PRODUCT_DATA && document.getElementById('products')){
      clearInterval(timer);
      init();
    }else if(tries>150){
      clearInterval(timer);
    }
  },100);
})();