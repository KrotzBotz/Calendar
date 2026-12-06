"use strict";
const getElement = selector => document.querySelector(selector);

const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

// get how many days are in a month (day 0 of the next month is the last day of this month)
const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

document.addEventListener("DOMContentLoaded", () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();         // 0 = January, 11 = December

    // show the month and year above the calendar
    getElement("#month_year").textContent = `${monthNames[month]} ${year}`;

    // getDay() gives the day of the week the month starts on (0 = Sunday, 6 = Saturday)
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = getDaysInMonth(year, month);

    const table = getElement("#calendar");
    let row = document.createElement("tr");

    // empty cells before the 1st of the month
    for (let i = 0; i < firstDay; i++) {
        row.appendChild(document.createElement("td"));
    }

    // one cell for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const cell = document.createElement("td");
        cell.textContent = day;

        // highlight today's date
        if (day === today.getDate()) {
            cell.className = "today";
        }
        row.appendChild(cell);

        // after Saturday, add the week to the table and start a new row
        if (row.children.length === 7) {
            table.appendChild(row);
            row = document.createElement("tr");
        }
    }

    // fill the rest of the last week with empty cells
    if (row.children.length > 0) {
        while (row.children.length < 7) {
            row.appendChild(document.createElement("td"));
        }
        table.appendChild(row);
    }
});
