/*الوصول إلى عناصر الصفحة*/
const form = document.getElementById('task-form');

const input = document.getElementById('task-input');

const list = document.getElementById('task-list');

/*إضافة حدث عند إرسال النموذج*/
form.addEventListener('submit', function (event) {
   event.preventDefault();
   const text = input.value.trim(); 


/*منع المهمة الفارغة*/

if (text==='') {
    input.focus();
    return
}

/*إنشاء المهمة*/

const li = document.createElement('li');

const span = document.createElement('span');

span.textContent = text;

 /*تحديد المهمة كمكتملة*/
 
 span.addEventListener('click', function () {
    li.classList.toggle('done');
 });

/*زر الحذف*/

const deleteButton = document.createElement('button');
deleteButton.type = 'button';

deleteButton.className = 'delete';

deleteButton.textContent = 'حذف';

deleteButton.addEventListener('click', function (){
li.remove();
});

li.append(span, deleteButton);
list.append(li);

input.value = '';
input.focus();
});