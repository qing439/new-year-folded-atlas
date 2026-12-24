import { printPhoto } from './gift-photo-store.js';
import { buildGiftFile } from './gift-export.js';
import { saveTicket,printURL } from './ticket.js';

const byId=id=>document.getElementById(id);
const payload=byId('gift-payload');
export const receivedBook=Boolean(payload);
const editable=!payload||payload.hasAttribute('data-editable');
const first='0/cottage';
const sample={
  to:'你',from:'给你留座的人',photo:'',caption:'',
  letter:'旧年的最后一场雪落下来时，站台上的灯一盏盏亮了。捧着刚买的热可可，第一口还有点烫，下意识还是想递给你先尝尝。\n\n翻完这五页纸景，这一年也就轻轻合上了。比起宏大的祝愿，我更想把慢慢虚度的好时光留给你——一起听过零点钟声，再一起迎新年的第一缕晨光。\n\n信里夹着一张跨年双人票。新的一年，你挑日子，我们随时出发。',
  promise:'新的一年，一起坐一趟慢车去看雪。零点之后，再喝两杯热可可。'
};

function jpegURL(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=reject;
    reader.readAsDataURL(blob);
  });
}

function addressEnvelope(card,details){
  const prefix=details.prefix??'For',name=details.to||'你';
  const line=details.envelope||('寄自  '+(details.from||'我'));
  const width=text=>Array.from(text).reduce((n,c)=>n+(/[\x00-\xff]/.test(c)?.6:1),0);
  card.querySelector('.prefix').textContent=prefix;
  card.querySelector('.address strong').textContent=name;
  card.querySelector('.sender').textContent=line;
  card.style.setProperty('--name-size',Math.min(1,7.3/(width(name)+width(prefix))));
  card.style.setProperty('--sender-size',Math.min(4.25,65/width(line))+'cqw');
}

export function createDedication({onEdition,onMemory,onWish,onContinue}){
  let gift=payload?JSON.parse(payload.textContent):sample;
  let pendingMemory=false,arrivesAt=null,chapter=0,settled=false;
  const story=byId('story-gift'),letter=byId('correspondence');
  const form=byId('gift-form'),writer=byId('writer');
  const stamp=byId('mail'),editLetter=byId('edit-letter');
  const personalize=byId('personalize'),switchView=byId('see-memory');
  const close=byId('keep-letter'),ticket=byId('ticket');
  const enclosure=byId('enclosed'),picture=enclosure.querySelector('img');
  for(const dialog of [writer,letter]){
    dialog.querySelector('.paper-close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',event=>{
      if(event.target!==dialog)return;
      const b=dialog.getBoundingClientRect();
      if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)dialog.close();
    });
  }
  function apply(next){
    gift=next;
    const personal=gift!==sample;
    document.body.classList.toggle('sent-book',personal);
    personalize.hidden=editLetter.hidden=!editable;
    byId('original').hidden=receivedBook||!personal;
    addressEnvelope(stamp,personal?gift:{to:'You',envelope:'我把新年的第一场约定，折进了这本书里。'});
    const name=personal?'给 '+gift.to+' 的跨年礼物':'New Year Folded Atlas';
    stamp.setAttribute('aria-label',name+'，揭开火漆');
    byId('open-book').querySelector('span').textContent=personal?'翻开礼物':'翻开这份跨年礼物';
    document.title=name;
    document.documentElement.lang='zh-CN';
    onEdition(personal?{...gift,photo:gift.photo||printURL}:null);
  }

  function passage(index,ready){
    if(chapter!==index||!ready)cancel();
    chapter=index;settled=ready;
    const lines=[
      gift.photo?'雪夜小屋门前，藏着我们的一段回忆。':'岁末第一份礼物，留在雪夜小屋门前。',
      '灯火与钟声一起响起，旧年就慢了下来。',
      '走慢一点吧，把今年的脚印轻轻留在雪里。',
      '把发条再拧一圈，让零点前的夜晚过慢一点。',
      '新年第一缕光里，钟楼的钟声替我藏着一封信。'
    ];
    byId('passage').textContent=lines[index];
    story.hidden=index!==0&&index!==4;
    story.textContent=index===0?'拆红礼盒':'敲钟声，读信';
    story.disabled=!ready;
  }

  // The opening surprise and final note are two leaves of the same keepsake.
  function read(memory=false){
    if(writer.open||document.body.classList.contains('is-opening'))return;
    cancel();
    const hasPicture=Boolean(gift.photo);
    letter.classList.toggle('snapshot',memory);
    byId('greeting').textContent=memory?(hasPicture?'还记得这一刻吗？':'给'+gift.to+'留了靠窗的座位'):(gift.greeting||'致'+gift.to);
    editLetter.textContent=memory?'编辑照片与留言':'编辑书信';
    byId('letter-copy').textContent=memory?'':gift.letter;
    byId('signed').textContent=memory?'':'—— '+gift.from;
    enclosure.hidden=!memory;
    picture.hidden=!memory;
    if(memory)picture.src=gift.photo||printURL;
    else picture.removeAttribute('src');
    enclosure.querySelector('figcaption').textContent=gift.caption||(hasPicture?'我把这一刻，也折进了新一年的书里。':'我就坐在你旁边。跨年车票藏在最后一页的钟声里。');
    ticket.hidden=memory||!gift.promise;
    byId('ticket-status').textContent='';
    byId('ticket-plan').textContent=gift.promise;
    ticket.querySelector('.ticket-names').textContent=gift.to+'   &   '+gift.from;
    switchView.hidden=memory&&chapter===0;
    switchView.textContent=memory?'展开来信':hasPicture?'看看照片':'看看明信片';
    close.textContent=memory&&chapter===0?'收好，继续翻页':'收好这封信';
    switchView.onclick=()=>read(!memory);
    close.onclick=()=>{
      letter.close();
      if(memory&&chapter===0)onContinue();
    };
    if(!letter.open)letter.showModal();
    letter.scrollTop=0;
  }
  function cancel(){pendingMemory=false;arrivesAt=null;}
  function wantLetter(time,reduced){
    if(chapter!==4||!settled)return;
    if(reduced)read();
    else arrivesAt=time+2.12;
  }
  stamp.addEventListener('click',()=>byId('open-book').click());
  byId('read-letter').addEventListener('click',()=>read());
  byId('letter-cover').addEventListener('click',()=>{
    letter.close();
    byId('replay-intro').click();
  });
  byId('save-ticket').addEventListener('click',async()=>{
    const status=byId('ticket-status');
    status.textContent='正在印跨年车票…';
    try{
      await saveTicket(gift);
      status.textContent='已生成跨年车票图片，里面有你们的名字和约定。';
    }catch{
      status.textContent='未能生成车票，请重试。';
    }
  });
  story.addEventListener('click',()=>{
    if(!settled)return;
    if(chapter===0){pendingMemory=true;onMemory(first);}
    if(chapter===4)onWish();
  });
  if(editable)bindWriter();
  function bindWriter(){
    const status=byId('delivery-status'),picker=byId('send-photo');
    const thumb=byId('pick-memory').querySelector('img');
    const remove=byId('drop-memory');
    const preview=byId('mail-preview'),applyButton=form.querySelector('[value=preview]');
    const mini=stamp.querySelector('.parcel-card').cloneNode(true);
    mini.querySelector('strong').removeAttribute('id');
    preview.append(mini);
    let photo='',busy=false,source='cover';
    const fields=['to','from','prefix','envelope','greeting','letter','caption','promise'];
    const inputFor=key=>byId('send-'+key);
    const values=()=>Object.fromEntries(fields.map(key=>[key,inputFor(key).value.trim()]));
    function refreshPreview(){
      const details=values();
      addressEnvelope(preview,details);
      inputFor('greeting').placeholder='致'+(details.to||'收件人');
      inputFor('envelope').placeholder='寄自  '+(details.from||'寄件人');
    }
    const setBusy=state=>{
      busy=state;
      for(const el of form.elements)if(!el.matches('.paper-close'))el.disabled=state;
    };
    function setPhoto(url){
      photo=url;
      if(url)thumb.src=url;else thumb.removeAttribute('src');
      thumb.hidden=remove.hidden=!url;
      thumb.previousElementSibling.hidden=!!url;
    }
    function openWriter(origin){
      cancel();
      source=origin;
      if(letter.open)letter.close();
      applyButton.textContent=origin==='cover'?'预览封面':origin==='memory'?'预览照片':'预览书信';
      writer.showModal();writer.scrollTop=0;
      if(origin!=='cover'){
        const focus=inputFor(origin==='memory'?'caption':'letter');
        focus.focus({preventScroll:true});
        focus.scrollIntoView({block:'nearest'});
      }
    }
    function fillForm(data){
      for(const key of fields){
        const input=inputFor(key);
        input.value=data[key]??(key==='prefix'?'For':'');
        input.setCustomValidity('');
        input.scrollTop=0;
      }
      setPhoto(data.photo||'');
      refreshPreview();
    }
    fillForm(gift);
    const fileInput=byId('load-gift'),load=byId('import-gift');
    let beforeImport=null;
    load.addEventListener('click',()=>{
      if(!beforeImport){fileInput.click();return;}
      fillForm(beforeImport);beforeImport=null;
      load.textContent='导入已有礼物';status.textContent='已撤销导入。';
    });
    fileInput.addEventListener('change',async()=>{
      const file=fileInput.files[0];fileInput.value='';
      if(!file||busy)return;
      setBusy(true);
      try{
        // Read only the JSON record. Never load the supplied HTML as a document.
        if(file.size>48*1024*1024)throw new Error();
        const record=(await file.text()).match(/<script type="application\/json" id="gift-payload"(?: data-editable)?>([^<]*)<\/script>/);
        if(!record)throw new Error();
        const data=JSON.parse(record[1]);
        for(const key of fields){
          const value=data[key]??'',input=inputFor(key);
          if(typeof value!=='string'||value.length>input.maxLength||(input.required&&!value.trim()))throw new Error();
        }
        if(data.photo){
          if(typeof data.photo!=='string'||!/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i.test(data.photo))throw new Error();
          const img=new Image();img.src=data.photo;await img.decode();
        }
        beforeImport={...values(),photo};
        fillForm(data);
        load.textContent='撤销导入';
        status.textContent='已读取礼物，可以修改了。原文件不会改变。';
      }catch{
        status.textContent='未能读取，请选择从这本绘本下载的礼物 HTML 文件。';
      }finally{setBusy(false);}
    });
    personalize.addEventListener('click',()=>openWriter('cover'));
    editLetter.addEventListener('click',()=>openWriter(letter.classList.contains('snapshot')?'memory':'letter'));
    writer.addEventListener('close',()=>{
      if(source!=='cover')read(source==='memory');
    });
    byId('pick-memory').addEventListener('click',()=>picker.click());
    remove.addEventListener('click',()=>{setPhoto('');status.textContent='';});
    picker.addEventListener('change',async()=>{
      const file=picker.files[0];picker.value='';
      if(!file||busy)return;
      setBusy(true);status.textContent='正在冲印照片…';
      try{
        setPhoto(await jpegURL(await printPhoto(file)));
        status.textContent='照片会从第一章门口的红礼盒里弹出来。';
      }catch{status.textContent='请选择 25 MB 以内、可读取的 JPG、PNG 或 WebP 照片。';}
      finally{setBusy(false);}
    });
    byId('original').addEventListener('click',()=>{
      source='cover';
      apply(sample);writer.close();byId('replay-intro').click();status.textContent='';
    });
    form.addEventListener('input',event=>{
      if(event.target.setCustomValidity)event.target.setCustomValidity('');
      if(['send-prefix','send-to','send-from','send-envelope'].includes(event.target.id))refreshPreview();
      status.textContent='';
    });
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      if(busy)return;
      const next={...values(),photo};
      next.promise=next.promise.replace(/\s*\n\s*/g,' ');
      for(const key of fields){
        const input=inputFor(key);
        if(input.required&&!next[key]){
          input.setCustomValidity('写几个字再封好这份跨年礼物吧。');input.reportValidity();return;
        }
      }
      const action=event.submitter?.value||'preview';
      beforeImport=null;load.textContent='导入已有礼物';
      if(action==='preview'){
        apply(next);
        passage(chapter,settled);
        writer.close();
        if(source==='cover')byId('replay-intro').click();
        status.textContent='';return;
      }
      const draft=action==='draft';
      setBusy(true);status.textContent='正在装订五页纸景和新年来信…';
      try{
        const file=await buildGiftFile(next,draft);
        const link=document.createElement('a');
        link.href=URL.createObjectURL(file);
        link.download=(draft?'跨年礼物_可编辑_':'跨年礼物_')+next.to.replace(/[^\p{L}\p{N}_-]/gu,'_')+'.html';
        document.body.append(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(link.href),60000);
        if(writer.open){apply(next);passage(chapter,settled);}
        status.textContent=draft?'已生成可编辑版。下次打开下载的 HTML 文件，可以继续修改。':'已生成赠送版。请把下载的 HTML 文件私下发给对方，阅读时不显示编辑按钮。';
      }catch(error){
        console.error(error);status.textContent='没能装订完成。请确认绘本服务在运行，再试一次。';
      }finally{setBusy(false);}
    });
  }
  apply(gift);
  return {
    get personal(){return gift!==sample;},
    get details(){return gift;},
    passage,cancel,wantLetter,read,
    tick(time){
      if(arrivesAt!==null&&time>=arrivesAt){
        arrivesAt=null;
        if(!document.querySelector('dialog[open]'))read();
      }
    },
    reveal(parcel){
      if(parcel.key===first&&(pendingMemory||gift!==sample)){read(true);return true;}
      if(gift!==sample&&parcel.key==='4/under-star'){read();return true;}
      return false;
    }
  };
}
