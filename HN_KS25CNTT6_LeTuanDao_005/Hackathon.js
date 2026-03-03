let employees = [
    { id: 1, name: "Nguyễn Văn A", age: 20, salary: 20, position: "Intern" },
    { id: 2, name: "Trần Thị B", age: 22, salary: 50, position: "Manager" },
    { id: 3, name: "Lê Văn C", age: 20, salary: 35, position: "Developer" },
    { id: 4, name: "Đặng Thịnh D", age: 21, salary: 30, position: "Tester" }
];

function addEmployees(array) {
    let condition = 1;
    validPosition = ["Developer", "Tester", "Manager", "Intern"];

    let addId = +prompt("Nhập id của nhân viên mới");
    let checkId = array.find(function (element) {
        return element.id == addId;
    });
    if (checkId) {
        alert(`ID đã tồn tại, vui lòng chọn ID khác.`);
        condition = 0;
    }

    let addName = prompt("Nhập tên của nhân viên mới");
    let checkName = array.find(function (element) {
        return element.name === addName;
    });
    if (checkName) {
        alert(`Tên nhân viên đã tồn tại`);
        condition = 0;
    }
    let addAge = +prompt("Nhập tuổi của nhân viên mới");
    let addSalary = +prompt("Nhập lương của nhân viên mới");
    if (addAge < 18 || addSalary < 0) {
        alert(`Tuổi phải lớn hơn 18 và Lương phải là số lớn hơn 0`);
        condition = 0;
    }
    let addPosition = prompt("Nhập chức vụ của nhân viên mới");
    let checkPosition = validPosition.find(function (element) {
        return element == addPosition;
    });
    if (!checkPosition) {
        alert("Chức vụ không hợp lệ");
        condition = 0;
    }



    if (condition !== 0) {
        array.push(` id: ${addId}, name: ${addName}, age: ${addAge}, salary: ${addSalary}, position: ${addPosition}`)
        alert(`Đã thêm nhân viên: ${addName}`);
    } else {
        alert(`Không thể thêm nhân viên: ${addName}`);
    }

}
function displayEmployees(array) {
    array.forEach(function (element, index) {
        console.log(`ID: ${element.id} - Tên:${element.name} - Tuổi:${element.age} - Chức vụ(${element.position}) - Lương:${element.salary}`);
    });
}

function updateEmployees(array) {
    let findId = +prompt("Nhập id của nhân viên cần tìm");
    const result = array.findIndex(function (element, index) {
        return element.id === findId;
    });
    if (result !== -1) {
        let condition = 1;
        validPosition = ["Developer", "Tester", "Manager", "Intern"];

        let updateId = +prompt("Nhập id mới");
        let checkId = array.find(function (element) {
            return element.id == updateId;
        });
        if (checkId) {
            alert(`ID đã tồn tại, vui lòng chọn ID khác.`);
            condition = 0;
        }

        let updateName = prompt("Nhập tên của nhân viên mới");
        let checkName = array.find(function (element) {
            return element.name === updateName;
        });
        if (checkName) {
            alert(`Tên nhân viên đã tồn tại`);
            condition = 0;
        }
        let updateAge = +prompt("Nhập tuổi của nhân viên mới");
        let updateSalary = +prompt("Nhập lương của nhân viên mới");
        if (updateAge < 18 || updateSalary < 0) {
            alert(`Tuổi phải lớn hơn 18 và Lương phải là số lớn hơn 0`);
            condition = 0;
        }
        let updatePosition = prompt("Nhập chức vụ của nhân viên mới");
        let checkPosition = validPosition.find(function (element) {
            return element == updatePosition;
        });
        if (!checkPosition) {
            alert("Chức vụ không hợp lệ");
            condition = 0;
        }



        if (condition !== 0) {
            array[result].id = updateId
            array[result].name = updateName
            array[result].age = updateAge
            array[result].salary = updateSalary
            array[result].position = updatePosition
            alert(`Đã cập nhật nhân viên`);
        } else {
            alert(`Không thể cập nhật nhân viên`);
        }
    } else {
        console.log("Tên nhân viên không tồn tại!");
    }
}

function deletedEmployees(array) {
    let findId = +prompt("Nhập id của nhân viên cần tìm");
    const result = array.findIndex(function (element, index) {
        return element.id === findId;
    });
    if (result !== -1) {
        let question = +prompt(`
            Bạn muốn xóa nhân viên này không?
            1. Có
            2. Không
            `);
        switch (question) {
            case 1:
                array.splice(result, 1);
                break;
            case 2:
                alert("nhân viên không bị xóa khỏi danh sách");
                break;
            default:
                alert("Lựa chọn không hợp lệ, vui lòng thử lại!");
                break;
        }
    } else {
        console.log("Tên nhân viên không tồn tại!");
    }
}

function sortEmployees(array) {
    let question = +prompt(`
            Bạn muốn sắp xếp theo chiều nào?
            1. Tăng dần
            2. Giàm dần
            `);
    switch (question) {
        case 1:
            array = array.sort((a, b) => a.salary - b.salary);
            console.table(array);
            break;
        case 2:
            array = array.sort((a, b) => b.salary - a.salary);
            console.table(array);
            break;
        default:
            alert("Lựa chọn không hợp lệ, vui lòng thử lại!");
            break;
    }
}

function totalSalaryEmployees(array) {
    let total = array.reduce(function (acc, cur) {
        return acc + cur.salary;
    }, 0);
    console.log(`Tổng lương của công ty hiện tại là: ${total}`);


}


function findByPositionEmployees(array) {

    let employeesPosition = prompt("NHập chức vụ cần tìm");
    validPosition = ["Developer", "Tester", "Manager", "Intern"];
    let checkPosition = validPosition.find(function (element) {
        return element == employeesPosition;
    });
    if (checkPosition) {
        let lookEmployees = array.filter(function (element, index) {
            return element.position === employeesPosition;
        });
    }


}



let choice;
function employeesManagement() {
    do {
        choice = +prompt(`
            0. Thoát
            1. Thêm nhân viên
            2. Xóa nhân viên
            3. Hiển thị danh sách nhân viên
            4. Cập nhật thông tin nhân viên
            5. Tìm nhân viên
            6. Lọc nhân viên theo chức vụ
            7. Tính tổng lương cho công ty
            8. Sắp xếp nhân viên theo lương
            9. Tìm kiếm nhân viên theo khoảng lương
        `);
        switch (choice) {
            case 0:
                console.log("Thoát");
                break;
            case 1:
                addEmployees(employees);
                break;
            case 2:
                deletedEmployees(employees);
                break;
            case 3:
                displayEmployees(employees);
                break;
            case 4:
                updateEmployees(employees);
                break;
            case 5:
                findEmployees(employees);
                break;
            case 6:
                findByPositionEmployees(employees);
                break;
            case 7:
                totalSalaryEmployees(employees);
                break;
            case 8:
                sortEmployees(employees);
                break;
            case 9:
                findBySalaryEmployees(employees);
                break;
            default:
                alert("Lựa chọn không hợp lệ, vui lòng thử lại!");
                break;
        }
    } while (choice);
}
employeesManagement();