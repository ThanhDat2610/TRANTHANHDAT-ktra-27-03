const list = JSON.parse(localStorage.getItem("list")) || [];
console.log(list);

if (list.length === 0) {
  let employees = [
    {
      id: 1,
      name: "Nguyen Van An",
      date: "12/05/1990",
      email: "an.nguyen@company.vn",
      address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    },
    {
      id: 2,
      name: "Trần Thị Bích",
      date: "23/08/1995",
      email: "bich.tran@company.vn",
      address: "45 Nguyễn Huệ, Quận 1, TP. HCM",
    },
    {
      id: 3,
      name: "Nguyen Van An",
      date: "12/05/1990",
      email: "an.nguyen@company.vn",
      address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    },
    {
      id: 4,
      name: "Nguyen Van An",
      date: "12/05/1990",
      email: "an.nguyen@company.vn",
      address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    },
    {
      id: 5,
      name: "Nguyen Van An",
      date: "12/05/1990",
      email: "an.nguyen@company.vn",
      address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    },
    {
      id: 6,
      name: "Nguyen Van An",
      date: "12/05/1990",
      email: "an.nguyen@company.vn",
      address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    },
    {
      id: 7,
      name: "Nguyen Van A",
      date: "12/05/1990",
      email: "an.nguyen@company.vn",
      address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    },
  ];
  localStorage.setItem("list", JSON.stringify(employees));
}



let nextId = 8;
let nextSTT = 0;
let indexEdit = null;

const tableBody = document.querySelector("#tableBody");
console.log(tableBody);
const form = document.querySelector("#form");
console.log(form);
const inputName = document.querySelector("#inputName");
const inputDob = document.querySelector("#inputDob");
const inputEmail = document.querySelector("#inputEmail");
const inputAddress = document.querySelector("#inputAddress");
const btnSubmit = document.querySelector("#btnSubmit");

// let day = inputDob.value.getDay()

// const formatDate = (string)=>{

// var array = JSON.parse("[" + string + "]");

//     let day = array.splice(8,2)
//     let month = array.splice(5,2)
//     let year = array.splice(0,4)
//     let formatedDate = `${day}/${month}/${year}`
//     return formatedDate
// }

const clearData = () => {
  inputName.value = "";
  inputDob.value = "";
  inputEmail.value = "";
  inputAddress.value = "";
};

const renderData = () => {
  let newRender = ` `;
  list.forEach((employee, index) => {
    newRender += `
    <tr>
                <td>${employee.id}</td>
                <td class="td-name">${employee.name}</td>
                <td>${employee.date}</td>
                <td class="td-email">${employee.email}</td>
                <td>${employee.address}</td>
                <td>
                  <div class="td-actions">
                    <button onclick="handleEdit(${employee.id})" class="btn btn-sm btn-edit">✏ Sửa</button>
                    <button onclick="handleDelete(${index})" class="btn btn-sm btn-delete">✕ Xóa</button>
                  </div>
                </td>
              </tr>
    `;
    tableBody.innerHTML = newRender;
  });
};
renderData();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let employee = {
    id: nextId++,
    name: inputName.value,
    date: inputDob.value,
    email: inputEmail.value,
    address: inputAddress.value,
  };

  console.log(typeof inputDob.value);
  console.log(indexEdit);

  if (indexEdit || indexEdit == 0) {
    console.log("kooko");
    list[indexEdit] = employee;
  } else {
    list.push(employee);
  }

  console.log(list);
  localStorage.setItem("list", JSON.stringify(list));
  clearData();
  renderData();
});

const handleDelete = (index) => {
  const isConfirm = confirm(
    `Ban co chac chan muon xoa nguoi dung co ten la: ${list[index].name}`,
  );

  if (isConfirm) {
    list.splice(index, 1);
    localStorage.setItem("list", JSON.stringify(list));
    renderData();
  }
};

const handleEdit = (id) => {
  const employee = list.find((e) => e.id === id);

  inputName.value = employee.name;
  inputEmail.value = employee.email;
  inputAddress.value = employee.address;
  inputDob.value = employee.dob;

  isUpdated = id;
  document.querySelector("#btnSubmit").textContent = "Cập nhập nhân viên";
};


console.log(list);


const inputSearch = document.getElementById("searchInput");

inputSearch.addEventListener("input", () => {
  const value = inputSearch.value.toLowerCase();
  const filtered = list.filter((item) => item.toLowerCase().includes(value));
  tableBody.innerHTML = filtered
    .map(
      (item) => `
        <tr>
                <td>${item.id}</td>
                <td class="td-name">${item.name}</td>
                <td>${item.date}</td>
                <td class="td-email">${item.email}</td>
                <td>${item.address}</td>
                <td>
                  <div class="td-actions">
                    <button onclick="handleEdit(${item.id})" class="btn btn-sm btn-edit">✏ Sửa</button>
                    <button onclick="handleDelete(${item.id})" class="btn btn-sm btn-delete">✕ Xóa</button>
                  </div>
                </td>
              </tr>
        `,
    )
    .join("");
});
