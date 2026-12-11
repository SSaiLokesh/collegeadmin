const API = '/api';
let currentType = 'students';
let editingId = null;
let toastTimer;
const $ = (id) => document.getElementById(id);
const configs = {
  students: { label: 'Student', plural: 'Students', fields: [
    ['studentId','Student ID','text',true],['firstName','First name','text',true],['lastName','Last name','text',false],['email','Email','email',true],['phone','Phone','tel',false],['department','Department','text',true],['course','Course / program','text',false],['year','Year','number',true],['status','Status','select',true,['Active','Inactive']]
  ]},
  faculty: { label: 'Faculty', plural: 'Faculty', fields: [
    ['facultyId','Faculty ID','text',true],['firstName','First name','text',true],['lastName','Last name','text',false],['email','Email','email',true],['phone','Phone','tel',false],['department','Department','text',true],['designation','Designation','text',true],['experience','Experience (years)','number',true],['status','Status','select',true,['Active','Inactive']]
  ]}
};
async function request(url, options={}) {
  const response = await fetch(url, { headers: {'Content-Type':'application/json'}, ...options });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Request failed');
  return result;
}
function notify(message) { const toast=$('toast'); toast.textContent=message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('show'),2600); }
function showView(view) {
  document.querySelectorAll('.view').forEach(el=>el.classList.add('hidden'));
  $(`${view}-view`).classList.remove('hidden');
  document.querySelectorAll('.nav-item').forEach(el=>el.classList.toggle('active',el.dataset.view===view));
  $('page-title').textContent = view==='dashboard'?'Dashboard':configs[view].plural;
  if(view==='students'||view==='faculty'){currentType=view; loadRecords(view);}
  if(view==='dashboard') loadDashboard();
}
async function loadDashboard(){
  try { const {data}=await request(`${API}/dashboard`); $('student-count').textContent=data.students; $('faculty-count').textContent=data.faculty; $('active-student-count').textContent=data.activeStudents; $('active-faculty-count').textContent=data.activeFaculty; }
  catch(error){notify(`Dashboard: ${error.message}`);}
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function loadRecords(type){
  const prefix=type==='students'?'student':'faculty'; const tbody=$(`${prefix}-rows`); tbody.innerHTML='<tr><td colspan="6" class="empty">Loading...</td></tr>';
  const search=encodeURIComponent($(`${prefix}-search`).value.trim()); const status=encodeURIComponent($(`${prefix}-status`).value);
  try { const {data}=await request(`${API}/${type}?search=${search}&status=${status}`); renderRows(type,data); }
  catch(error){tbody.innerHTML=`<tr><td colspan="6" class="empty">${escapeHtml(error.message)}. Is the backend and database running?</td></tr>`;}
}
function renderRows(type,items){
  const prefix=type==='students'?'student':'faculty'; const tbody=$(`${prefix}-rows`);
  if(!items.length){tbody.innerHTML='<tr><td colspan="6" class="empty">No records found. Add your first record.</td></tr>';return;}
  tbody.innerHTML=items.map(item=>{
    const name=`${item.firstName} ${item.lastName||''}`.trim();
    const detail=type==='students'?`<td>${escapeHtml(item.year)}</td>`:`<td>${escapeHtml(item.designation)}</td>`;
    const id=type==='students'?item.studentId:item.facultyId;
    return `<tr><td><strong>${escapeHtml(name)}</strong><small>${escapeHtml(item.email)}</small></td><td>${escapeHtml(id)}</td><td>${escapeHtml(item.department)}</td>${detail}<td><span class="status ${item.status==='Inactive'?'inactive':''}">${escapeHtml(item.status)}</span></td><td><div class="actions"><button class="action" data-edit="${item._id}">Edit</button><button class="action delete" data-delete="${item._id}">Delete</button></div></td></tr>`;
  }).join('');
  tbody.querySelectorAll('[data-edit]').forEach(btn=>btn.addEventListener('click',()=>openForm(type,items.find(x=>x._id===btn.dataset.edit))));
  tbody.querySelectorAll('[data-delete]').forEach(btn=>btn.addEventListener('click',()=>deleteRecord(type,btn.dataset.delete)));
}
function openForm(type,record=null){
  currentType=type; editingId=record?record._id:null; const config=configs[type];
  $('form-title').textContent=`${record?'Edit':'Add'} ${config.label.toLowerCase()}`; $('form-eyebrow').textContent=record?'UPDATE RECORD':'NEW RECORD'; $('form-error').textContent='';
  $('form-fields').innerHTML=config.fields.map(([key,label,inputType,required,options])=>{
    const value=record?.[key]??(key==='status'?'Active':'');
    const control=inputType==='select'?`<select name="${key}" ${required?'required':''}>${options.map(opt=>`<option ${value===opt?'selected':''}>${opt}</option>`).join('')}</select>`:`<input name="${key}" type="${inputType}" value="${escapeHtml(value)}" ${required?'required':''} ${inputType==='number'?'min="'+(key==='year'?1:0)+'"':''} ${key==='year'?'max="6"':''} ${record&&key=== (type==='students'?'studentId':'facultyId')?'readonly':''}>`;
    return `<div class="field"><label>${label}${required?' *':''}</label>${control}</div>`;
  }).join('');
  $('record-dialog').showModal();
}
async function saveRecord(event){
  event.preventDefault(); const form=new FormData(event.target); const payload=Object.fromEntries(form.entries());
  for(const key of ['year','experience']) if(payload[key]!==undefined) payload[key]=Number(payload[key]);
  try { await request(`${API}/${currentType}${editingId?'/'+editingId:''}`,{method:editingId?'PUT':'POST',body:JSON.stringify(payload)}); $('record-dialog').close(); notify(`${configs[currentType].label} ${editingId?'updated':'added'} successfully`); await loadRecords(currentType); await loadDashboard(); }
  catch(error){$('form-error').textContent=error.message;}
}
async function deleteRecord(type,id){
  if(!confirm('Delete this record? This cannot be undone.'))return;
  try{await request(`${API}/${type}/${id}`,{method:'DELETE'});notify('Record deleted');await loadRecords(type);await loadDashboard();}
  catch(error){notify(error.message);}
}
document.querySelectorAll('[data-view]').forEach(btn=>btn.addEventListener('click',()=>showView(btn.dataset.view)));
document.querySelectorAll('[data-go]').forEach(btn=>btn.addEventListener('click',()=>showView(btn.dataset.go)));
$('add-student').addEventListener('click',()=>openForm('students'));
$('add-faculty').addEventListener('click',()=>openForm('faculty'));
$('record-form').addEventListener('submit',saveRecord);
$('close-dialog').addEventListener('click',()=>$('record-dialog').close());
$('cancel-dialog').addEventListener('click',()=>$('record-dialog').close());
let searchDebounce; ['student-search','faculty-search'].forEach(id=>$(id).addEventListener('input',()=>{clearTimeout(searchDebounce);searchDebounce=setTimeout(()=>loadRecords(id.startsWith('student')?'students':'faculty'),250);}));
['student-status','faculty-status'].forEach(id=>$(id).addEventListener('change',()=>loadRecords(id.startsWith('student')?'students':'faculty')));
loadDashboard();
