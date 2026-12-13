interface Student {
    firstName: string;
    lastName: string;
    age: number;
    location: string;
}

const student1: Student = {
    firstName: 'Alice',
    lastName: 'Dupont',
    age: 24,
    location: 'Paris',
};

const student2: Student = {
    firstName: 'Bob',
    lastName: 'Martin',
    age: 27,
    location: 'Lyon',
};

const studentsList: Array<Student> = [student1, student2];

const table: HTMLTableElement = document.createElement('table');
const tbody: HTMLTableSectionElement = document.createElement('tbody');

studentsList.forEach((student: Student): void => {
    const row: HTMLTableRowElement = document.createElement('tr');

    const firstNameC: HTMLTableCellElement = document.createElement('td');
    firstNameC.textContent = student.firstName;

    const locationC: HTMLTableCellElement = document.createElement('td');
    locationC.textContent = student.location;

    row.appendChild(firstNameC);
    row.appendChild(locationC);
    tbody.appendChild(row);
});

table.appendChild(tbody);
document.body.appendChild(table);
