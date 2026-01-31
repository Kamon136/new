const data = {
  classes: ["10A", "10B", "11A", "11B", "СПО-21"],
  students: [
    { id: 1, name: "Анна Лебедева", class: "10A" },
    { id: 2, name: "Илья Мартынов", class: "10A" },
    { id: 3, name: "Лев Аникин", class: "10B" },
    { id: 4, name: "Ксения Орлова", class: "10B" },
    { id: 5, name: "Мария Нечаева", class: "11A" },
    { id: 6, name: "Роман Сафонов", class: "11A" },
    { id: 7, name: "Артём Фомин", class: "11B" },
    { id: 8, name: "Полина Миронова", class: "11B" },
    { id: 9, name: "Юлия Назарова", class: "СПО-21" },
    { id: 10, name: "Денис Комаров", class: "СПО-21" }
  ],
  attendance: [
    { studentId: 1, status: "present", reason: "", note: "" },
    { studentId: 2, status: "late", reason: "Транспорт", note: "Опоздание 10 мин" },
    { studentId: 3, status: "present", reason: "", note: "" },
    { studentId: 4, status: "absent", reason: "Болезнь", note: "Справка загружена" },
    { studentId: 5, status: "present", reason: "", note: "" },
    { studentId: 6, status: "late", reason: "Семейные обстоятельства", note: "Преподаватель предупреждён" },
    { studentId: 7, status: "present", reason: "", note: "" },
    { studentId: 8, status: "present", reason: "", note: "" },
    { studentId: 9, status: "absent", reason: "Соревнования", note: "Приказ подписан" },
    { studentId: 10, status: "present", reason: "", note: "" }
  ],
  grades: [
    {
      studentId: 1,
      subject: "Математика",
      average: 4.6,
      progress: 86,
      lastGrade: "5 (контрольная)"
    },
    {
      studentId: 2,
      subject: "Математика",
      average: 3.8,
      progress: 68,
      lastGrade: "4 (тест)"
    },
    {
      studentId: 3,
      subject: "Информатика",
      average: 4.9,
      progress: 92,
      lastGrade: "5 (проект)"
    },
    {
      studentId: 4,
      subject: "Информатика",
      average: 3.4,
      progress: 55,
      lastGrade: "3 (практика)"
    },
    {
      studentId: 5,
      subject: "Русский язык",
      average: 4.2,
      progress: 80,
      lastGrade: "4 (диктант)"
    },
    {
      studentId: 6,
      subject: "Русский язык",
      average: 3.9,
      progress: 70,
      lastGrade: "4 (изложение)"
    },
    {
      studentId: 7,
      subject: "История",
      average: 4.1,
      progress: 76,
      lastGrade: "5 (эссе)"
    },
    {
      studentId: 8,
      subject: "История",
      average: 3.7,
      progress: 63,
      lastGrade: "4 (опрос)"
    },
    {
      studentId: 9,
      subject: "Экономика",
      average: 4.4,
      progress: 83,
      lastGrade: "5 (проект)"
    },
    {
      studentId: 10,
      subject: "Экономика",
      average: 3.5,
      progress: 59,
      lastGrade: "3 (самостоятельная)"
    }
  ],
  teachers: [
    { name: "Светлана Белова", status: "Проводит урок", subject: "Математика" },
    { name: "Георгий Исаев", status: "Проверка работ", subject: "Информатика" },
    { name: "Татьяна Пирогова", status: "Консультация", subject: "Русский язык" },
    { name: "Константин Селезнёв", status: "Окно", subject: "История" }
  ],
  risks: [
    {
      title: "10B: рост пропусков",
      description: "Увеличение пропусков на 12% за неделю. Требуется беседа с классным руководителем."
    },
    {
      title: "СПО-21: академический долг",
      description: "5 студентов не закрыли модуль «Экономика». План корректирующих занятий готов."
    },
    {
      title: "11A: снижение среднего балла",
      description: "Средний балл снизился до 3.9. Рекомендовано пересмотреть расписание контрольных."
    }
  ],
  signals: [
    {
      title: "Риск отчисления",
      text: "2 студента с высоким риском: более 15 пропусков без уважительной причины и средний балл < 3.0."
    },
    {
      title: "Прогноз по ВПР",
      text: "Математика: ожидаемый средний балл 4.1 при текущих темпах выполнения домашних работ."
    },
    {
      title: "Рекомендация по нагрузке",
      text: "Увеличить практические занятия в 10A: рост вовлечённости на 18%."
    }
  ],
  schedule: [
    {
      title: "Информатика",
      time: "08:30 - 09:15",
      room: "Аудитория 204",
      teacher: "Г. Исаев",
      status: "идёт"
    },
    {
      title: "Математика",
      time: "09:30 - 10:15",
      room: "Аудитория 101",
      teacher: "С. Белова",
      status: "через 15 мин"
    },
    {
      title: "Русский язык",
      time: "10:30 - 11:15",
      room: "Аудитория 303",
      teacher: "Т. Пирогова",
      status: "подготовка"
    }
  ],
  reports: [
    {
      title: "Сводный журнал посещаемости",
      description: "Экспорт за выбранный период в Excel и PDF",
      status: "Готово"
    },
    {
      title: "Аналитика успеваемости",
      description: "Сравнение динамики по предметам и преподавателям",
      status: "Выполняется"
    },
    {
      title: "Список обучающихся группы риска",
      description: "Формируется на основе правил и ИИ-модели",
      status: "Требует проверки"
    }
  ],
  integrations: [
    { name: "Электронный дневник", status: "Подключено", state: "success" },
    { name: "СКУД (турникеты)", status: "Подключено", state: "success" },
    { name: "LMS Moodle", status: "Проверка токена", state: "warning" },
    { name: "Госуслуги", status: "Ожидает обновления", state: "warning" }
  ]
};

const classFilter = document.getElementById("classFilter");
const periodFilter = document.getElementById("periodFilter");
const metricsContainer = document.getElementById("metrics");
const riskList = document.getElementById("riskList");
const teacherActivity = document.getElementById("teacherActivity");
const attendanceTable = document.getElementById("attendanceTable").querySelector("tbody");
const attendanceDate = document.getElementById("attendanceDate");
const gradebook = document.getElementById("gradebook");
const subjectFilter = document.getElementById("subjectFilter");
const gradeChart = document.getElementById("gradeChart");
const attendanceChart = document.getElementById("attendanceChart");
const signals = document.getElementById("signals");
const scheduleBoard = document.getElementById("scheduleBoard");
const reportGrid = document.getElementById("reportGrid");
const integrations = document.getElementById("integrations");
const toast = document.getElementById("toast");

const navigationItems = document.querySelectorAll(".nav__item");
const sections = document.querySelectorAll(".section");

const statusLabels = {
  present: "Присутствует",
  absent: "Отсутствует",
  late: "Опоздание"
};

const statusClass = {
  present: "status--present",
  absent: "status--absent",
  late: "status--late"
};

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
};

const renderClassFilter = () => {
  classFilter.innerHTML = "<option value=\"all\">Все классы</option>";
  data.classes.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    classFilter.append(option);
  });
};

const getFilteredStudents = () => {
  const selectedClass = classFilter.value;
  return selectedClass === "all"
    ? data.students
    : data.students.filter((student) => student.class === selectedClass);
};

const renderMetrics = () => {
  const filteredStudents = getFilteredStudents();
  const total = filteredStudents.length;
  const attendanceRecords = data.attendance.filter((record) =>
    filteredStudents.some((student) => student.id === record.studentId)
  );
  const presentCount = attendanceRecords.filter((record) => record.status === "present").length;
  const absentCount = attendanceRecords.filter((record) => record.status === "absent").length;
  const lateCount = attendanceRecords.filter((record) => record.status === "late").length;
  const avgGrade =
    data.grades
      .filter((grade) => filteredStudents.some((student) => student.id === grade.studentId))
      .reduce((sum, grade) => sum + grade.average, 0) /
    Math.max(1, data.grades.length);

  const items = [
    {
      title: "Обучающихся",
      value: total,
      trend: "+2 новых в этом месяце"
    },
    {
      title: "Посещаемость",
      value: `${Math.round((presentCount / Math.max(1, attendanceRecords.length)) * 100)}%`,
      trend: `${lateCount} опозданий, ${absentCount} отсутствий`
    },
    {
      title: "Средний балл",
      value: avgGrade.toFixed(2),
      trend: periodFilter.value === "week" ? "+0.1 за неделю" : "+0.3 за месяц"
    },
    {
      title: "Группа риска",
      value: 7,
      trend: "-2 после кураторских бесед"
    }
  ];

  metricsContainer.innerHTML = items
    .map(
      (item) => `
      <div class="card">
        <h3>${item.title}</h3>
        <div class="value">${item.value}</div>
        <div class="trend">${item.trend}</div>
      </div>
    `
    )
    .join("");
};

const renderRisks = () => {
  riskList.innerHTML = data.risks
    .map(
      (risk) => `
      <div class="risk-item">
        <h4>${risk.title}</h4>
        <p>${risk.description}</p>
      </div>
    `
    )
    .join("");
};

const renderTeachers = () => {
  teacherActivity.innerHTML = data.teachers
    .map(
      (teacher) => `
      <div class="teacher">
        <div>
          <strong>${teacher.name}</strong>
          <span>${teacher.subject}</span>
        </div>
        <span>${teacher.status}</span>
      </div>
    `
    )
    .join("");
};

const renderAttendance = () => {
  const filteredStudents = getFilteredStudents();
  const rows = filteredStudents.map((student) => {
    const record = data.attendance.find((item) => item.studentId === student.id);
    const status = record?.status ?? "present";
    const statusText = statusLabels[status];
    return `
      <tr>
        <td>${student.name}</td>
        <td>${student.class}</td>
        <td><span class="status ${statusClass[status]}">${statusText}</span></td>
        <td>${record?.reason || "-"}</td>
        <td>${record?.note || "-"}</td>
      </tr>
    `;
  });

  attendanceTable.innerHTML = rows.join("");
};

const renderSubjects = () => {
  const subjects = [...new Set(data.grades.map((grade) => grade.subject))];
  subjectFilter.innerHTML = subjects
    .map((subject) => `<option value="${subject}">${subject}</option>`)
    .join("");
};

const renderGradebook = () => {
  const selectedSubject = subjectFilter.value;
  const filteredGrades = data.grades.filter((grade) => grade.subject === selectedSubject);
  gradebook.innerHTML = filteredGrades
    .map((grade) => {
      const student = data.students.find((item) => item.id === grade.studentId);
      return `
        <div class="grade-card">
          <div>
            <strong>${student?.name}</strong>
            <small>${student?.class} • ${grade.subject}</small>
          </div>
          <div>
            <strong>${grade.average.toFixed(1)}</strong>
            <small>Средний балл</small>
          </div>
          <div>
            <div class="grade-progress">
              <span style="width: ${grade.progress}%"></span>
            </div>
            <small>Освоение ${grade.progress}%</small>
          </div>
          <div>
            <strong>${grade.lastGrade}</strong>
            <small>Последняя оценка</small>
          </div>
        </div>
      `;
    })
    .join("");
};

const renderCharts = () => {
  const subjects = [...new Set(data.grades.map((grade) => grade.subject))];
  const subjectAverages = subjects.map((subject) => {
    const subjectGrades = data.grades.filter((grade) => grade.subject === subject);
    const avg =
      subjectGrades.reduce((sum, grade) => sum + grade.average, 0) /
      Math.max(1, subjectGrades.length);
    return { subject, value: avg };
  });

  gradeChart.innerHTML = subjectAverages
    .map(
      (item) => `
      <div class="chart-row">
        <strong>${item.subject}</strong>
        <div class="chart-bar"><span style="width: ${item.value * 20}%"></span></div>
        <strong>${item.value.toFixed(1)}</strong>
      </div>
    `
    )
    .join("");

  const attendanceByClass = data.classes.map((className) => {
    const classStudents = data.students.filter((student) => student.class === className);
    const classRecords = data.attendance.filter((record) =>
      classStudents.some((student) => student.id === record.studentId)
    );
    const present = classRecords.filter((record) => record.status === "present").length;
    return {
      className,
      value: Math.round((present / Math.max(1, classRecords.length)) * 100)
    };
  });

  attendanceChart.innerHTML = attendanceByClass
    .map(
      (item) => `
      <div class="chart-row">
        <strong>${item.className}</strong>
        <div class="chart-bar"><span style="width: ${item.value}%"></span></div>
        <strong>${item.value}%</strong>
      </div>
    `
    )
    .join("");
};

const renderSignals = () => {
  signals.innerHTML = data.signals
    .map(
      (signal) => `
      <div class="signal">
        <h4>${signal.title}</h4>
        <p>${signal.text}</p>
      </div>
    `
    )
    .join("");
};

const renderSchedule = () => {
  scheduleBoard.innerHTML = data.schedule
    .map(
      (item) => `
      <div class="schedule-card">
        <strong>${item.title}</strong>
        <span>${item.time}</span>
        <span>${item.room}</span>
        <span>${item.teacher}</span>
        <small>Статус: ${item.status}</small>
      </div>
    `
    )
    .join("");
};

const renderReports = () => {
  reportGrid.innerHTML = data.reports
    .map(
      (report) => `
      <div class="report-card">
        <strong>${report.title}</strong>
        <p>${report.description}</p>
        <span class="badge">${report.status}</span>
      </div>
    `
    )
    .join("");
};

const renderIntegrations = () => {
  integrations.innerHTML = data.integrations
    .map(
      (integration) => `
      <div class="integration">
        <div>
          <strong>${integration.name}</strong>
          <p>${integration.status}</p>
        </div>
        <span class="badge badge--${integration.state === "success" ? "success" : "warning"}">
          ${integration.state === "success" ? "OK" : "Проверить"}
        </span>
      </div>
    `
    )
    .join("");
};

const updateView = () => {
  renderMetrics();
  renderAttendance();
  renderGradebook();
  renderCharts();
};

navigationItems.forEach((item) => {
  item.addEventListener("click", () => {
    navigationItems.forEach((nav) => nav.classList.remove("nav__item--active"));
    item.classList.add("nav__item--active");
    const target = item.dataset.section;
    sections.forEach((section) => section.classList.remove("section--active"));
    document.getElementById(target).classList.add("section--active");
  });
});

classFilter.addEventListener("change", updateView);
periodFilter.addEventListener("change", renderMetrics);
subjectFilter.addEventListener("change", renderGradebook);

document.getElementById("refreshRisks").addEventListener("click", () => {
  showToast("Список рисков обновлён");
  renderRisks();
});

document.getElementById("markAllPresent").addEventListener("click", () => {
  data.attendance = data.attendance.map((record) => ({
    ...record,
    status: "present",
    reason: "",
    note: ""
  }));
  renderAttendance();
  renderMetrics();
  showToast("Все студенты отмечены как присутствующие");
});

document.getElementById("createReport").addEventListener("click", () => {
  showToast("Отчёт сформирован и отправлен в канцелярию");
});

document.getElementById("exportGrades").addEventListener("click", () => {
  showToast("Экспорт оценок отправлен в очередь печати");
});

document.getElementById("runForecast").addEventListener("click", () => {
  showToast("Прогнозирование завершено: модель обновлена");
});

document.getElementById("reserveRoom").addEventListener("click", () => {
  showToast("Запрос на бронирование отправлен диспетчеру");
});

document.getElementById("generateDoc").addEventListener("click", () => {
  showToast("Документ готов. Проверьте папку «Отчёты»");
});

document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast("Тема интерфейса обновлена");
});

attendanceDate.valueAsDate = new Date();

renderClassFilter();
renderSubjects();
renderRisks();
renderTeachers();
renderSignals();
renderSchedule();
renderReports();
renderIntegrations();
updateView();
