(() => {
  "use strict";

  const STORAGE_KEY = "medigest_hospital_data_v1";

  const VIEW_META = {
    dashboard: {
      title: "Tableau de bord",
      subtitle: "Vue d'ensemble des établissements et des soins",
    },
    hospitals: {
      title: "Hôpitaux & Établissements",
      subtitle: "Gestion des sites, capacités d'accueil et services médicaux",
    },
    patients: {
      title: "Dossiers Patients",
      subtitle: "Suivi des admissions, urgences et consultations",
    },
    staff: {
      title: "Personnel médical",
      subtitle: "Médecins, chirurgiens, infirmiers et plannings de garde",
    },
    appointments: {
      title: "Rendez-vous & Consultations",
      subtitle: "Planification et suivi des consultations médicales",
    },
    beds: {
      title: "Lits & Chambres",
      subtitle: "Disponibilité en temps réel et attribution des chambres",
    },
  };

  function createInitialData() {
    return {
      hospitals: [
        {
          id: "h1",
          name: "CHU Saint-Louis",
          city: "Paris",
          address: "1 Avenue Claude Vellefaux, 75010 Paris",
          phone: "01 42 49 49 49",
          director: "Dr. Claire Moreau",
          status: "Opérationnel",
          totalBeds: 120,
          services: ["Urgences", "Cardiologie", "Chirurgie", "Pédiatrie"],
        },
        {
          id: "h2",
          name: "Hôpital Central de la Croix",
          city: "Lyon",
          address: "103 Grande Rue de la Croix-Rousse, 69004 Lyon",
          phone: "04 72 07 18 00",
          director: "Dr. Marc Lefèvre",
          status: "Sous tension",
          totalBeds: 90,
          services: ["Urgences", "Maternité", "Neurologie", "Pneumologie"],
        },
        {
          id: "h3",
          name: "Clinique du Parc",
          city: "Bordeaux",
          address: "42 Allées de Boutaut, 33000 Bordeaux",
          phone: "05 56 43 70 00",
          director: "Mme Sophie Laurent",
          status: "Opérationnel",
          totalBeds: 65,
          services: ["Chirurgie", "Orthopédie", "Cardiologie", "Radiologie"],
        },
      ],
      staff: [
        {
          id: "s1",
          name: "Dr. Aminata Diallo",
          role: "Médecin urgentiste",
          specialty: "Urgences",
          hospitalId: "h1",
          availability: "En service",
          phone: "06 14 28 39 10",
        },
        {
          id: "s2",
          name: "Dr. Julien Mercier",
          role: "Chirurgien cardiaque",
          specialty: "Cardiologie",
          hospitalId: "h1",
          availability: "En consultation",
          phone: "06 72 19 45 02",
        },
        {
          id: "s3",
          name: "Dr. Camille Bernard",
          role: "Neurologue",
          specialty: "Neurologie",
          hospitalId: "h2",
          availability: "De garde",
          phone: "06 55 81 04 33",
        },
        {
          id: "s4",
          name: "Lucie Petit",
          role: "Infirmière cadre",
          specialty: "Pédiatrie",
          hospitalId: "h1",
          availability: "En service",
          phone: "06 31 90 12 44",
        },
        {
          id: "s5",
          name: "Dr. Thomas Girard",
          role: "Chirurgien orthopédiste",
          specialty: "Orthopédie",
          hospitalId: "h3",
          availability: "Repos",
          phone: "06 84 62 77 19",
        },
      ],
      patients: [
        {
          id: "p1",
          dossier: "PAT-2026-001",
          name: "Nadia Benali",
          age: 54,
          gender: "Féminin",
          bloodGroup: "O+",
          phone: "06 11 22 33 44",
          hospitalId: "h1",
          service: "Cardiologie",
          doctorId: "s2",
          status: "Hospitalisé",
          admissionDate: "2026-12-14",
          diagnosis: "Arythmie cardiaque sous surveillance",
        },
        {
          id: "p2",
          dossier: "PAT-2026-002",
          name: "Lucas Fontaine",
          age: 29,
          gender: "Masculin",
          bloodGroup: "A+",
          phone: "06 23 45 67 89",
          hospitalId: "h1",
          service: "Urgences",
          doctorId: "s1",
          status: "Urgence",
          admissionDate: "2026-12-16",
          diagnosis: "Traumatisme du poignet droit, radio demandée",
        },
        {
          id: "p3",
          dossier: "PAT-2026-003",
          name: "Hélène Dubois",
          age: 67,
          gender: "Féminin",
          bloodGroup: "B-",
          phone: "06 98 76 54 32",
          hospitalId: "h2",
          service: "Neurologie",
          doctorId: "s3",
          status: "Hospitalisé",
          admissionDate: "2026-12-13",
          diagnosis: "Bilan post-AVC et rééducation précoce",
        },
        {
          id: "p4",
          dossier: "PAT-2026-004",
          name: "Karim Ouali",
          age: 41,
          gender: "Masculin",
          bloodGroup: "AB+",
          phone: "06 44 55 66 77",
          hospitalId: "h3",
          service: "Orthopédie",
          doctorId: "s5",
          status: "En consultation",
          admissionDate: "2026-12-16",
          diagnosis: "Contrôle post-opératoire genou gauche",
        },
        {
          id: "p5",
          dossier: "PAT-2026-005",
          name: "Emma Chevalier",
          age: 8,
          gender: "Féminin",
          bloodGroup: "O-",
          phone: "06 77 88 99 00",
          hospitalId: "h1",
          service: "Pédiatrie",
          doctorId: "s4",
          status: "Sorti",
          admissionDate: "2026-12-12",
          diagnosis: "Fièvre aiguë résolue, sortie autorisée",
        },
      ],
      appointments: [
        {
          id: "a1",
          patientId: "p1",
          doctorId: "s2",
          hospitalId: "h1",
          date: "2026-12-16",
          time: "18:30",
          reason: "Échocardiographie de contrôle",
          status: "Planifié",
        },
        {
          id: "a2",
          patientId: "p2",
          doctorId: "s1",
          hospitalId: "h1",
          date: "2026-12-16",
          time: "17:45",
          reason: "Lecture des clichés radiographiques",
          status: "En cours",
        },
        {
          id: "a3",
          patientId: "p3",
          doctorId: "s3",
          hospitalId: "h2",
          date: "2026-12-17",
          time: "09:30",
          reason: "Évaluation neurologique hebdomadaire",
          status: "Planifié",
        },
        {
          id: "a4",
          patientId: "p4",
          doctorId: "s5",
          hospitalId: "h3",
          date: "2026-12-17",
          time: "11:00",
          reason: "Retrait des points de suture",
          status: "Planifié",
        },
      ],
      beds: [
        { id: "b1", code: "CH-101-A", hospitalId: "h1", service: "Cardiologie", status: "Occupé", patientId: "p1" },
        { id: "b2", code: "CH-101-B", hospitalId: "h1", service: "Cardiologie", status: "Disponible", patientId: "" },
        { id: "b3", code: "URG-04", hospitalId: "h1", service: "Urgences", status: "Occupé", patientId: "p2" },
        { id: "b4", code: "PED-202", hospitalId: "h1", service: "Pédiatrie", status: "Maintenance", patientId: "" },
        { id: "b5", code: "NEU-305", hospitalId: "h2", service: "Neurologie", status: "Occupé", patientId: "p3" },
        { id: "b6", code: "NEU-306", hospitalId: "h2", service: "Neurologie", status: "Disponible", patientId: "" },
        { id: "b7", code: "ORT-110", hospitalId: "h3", service: "Orthopédie", status: "Disponible", patientId: "" },
        { id: "b8", code: "CHI-112", hospitalId: "h3", service: "Chirurgie", status: "Disponible", patientId: "" },
      ],
    };
  }

  let state = loadState();
  let currentView = "dashboard";
  let activeHospitalFilter = "all";

  // Elements
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const globalHospitalFilter = document.getElementById("global-hospital-filter");
  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const toastContainer = document.getElementById("toast-container");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.hospitals)) {
          return parsed;
        }
      }
    } catch (_) {
      // Fallback to demo data if storage is unavailable or corrupted
    }
    return createInitialData();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  function formatDateFR(isoDate) {
    if (!isoDate) return "—";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function getHospitalById(id) {
    return state.hospitals.find((h) => h.id === id);
  }

  function getPatientById(id) {
    return state.patients.find((p) => p.id === id);
  }

  function getStaffById(id) {
    return state.staff.find((s) => s.id === id);
  }

  function filterByGlobalHospital(items) {
    if (activeHospitalFilter === "all") return items;
    return items.filter((item) => item.hospitalId === activeHospitalFilter);
  }

  function badgeClassForStatus(status) {
    switch (status) {
      case "Opérationnel":
      case "En service":
      case "Disponible":
      case "Terminé":
      case "Sorti":
        return "badge-success";
      case "Sous tension":
      case "De garde":
      case "Maintenance":
      case "En cours":
      case "Hospitalisé":
        return "badge-warning";
      case "Saturé":
      case "Urgence":
      case "Annulé":
        return "badge-danger";
      case "En consultation":
      case "Planifié":
      case "Occupé":
        return "badge-info";
      default:
        return "badge-neutral";
    }
  }

  // Navigation & Sidebar
  function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("open");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("open");
  }

  function switchView(viewName) {
    if (!VIEW_META[viewName]) return;
    currentView = viewName;

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });

    pageTitle.textContent = VIEW_META[viewName].title;
    pageSubtitle.textContent = VIEW_META[viewName].subtitle;
    closeSidebar();
    renderAll();
  }

  // Modal helpers
  function openModal(title, htmlContent) {
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    modalBody.innerHTML = "";
  }

  function openConfirmModal(title, message, onConfirm) {
    openModal(
      title,
      `
      <p style="margin-top:0">${escapeHtml(message)}</p>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" id="confirm-cancel-btn">Annuler</button>
        <button type="button" class="btn btn-danger" id="confirm-ok-btn">Confirmer</button>
      </div>
      `
    );
    document.getElementById("confirm-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("confirm-ok-btn").addEventListener("click", () => {
      closeModal();
      onConfirm();
    });
  }

  // Sync Select Dropdowns
  function syncGlobalFilters() {
    const previousHospital = activeHospitalFilter;
    globalHospitalFilter.innerHTML = `<option value="all">Tous les hôpitaux (${state.hospitals.length})</option>` +
      state.hospitals
        .map((h) => `<option value="${escapeHtml(h.id)}">${escapeHtml(h.name)} (${escapeHtml(h.city)})</option>`)
        .join("");

    if (previousHospital !== "all" && !getHospitalById(previousHospital)) {
      activeHospitalFilter = "all";
    }
    globalHospitalFilter.value = activeHospitalFilter;

    // Sync patient service filter
    const serviceFilter = document.getElementById("filter-patient-service");
    const prevService = serviceFilter.value;
    const services = new Set();
    state.hospitals.forEach((h) => h.services.forEach((s) => services.add(s)));
    state.patients.forEach((p) => {
      if (p.service) services.add(p.service);
    });
    serviceFilter.innerHTML =
      `<option value="all">Tous les services</option>` +
      Array.from(services)
        .sort((a, b) => a.localeCompare(b, "fr"))
        .map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`)
        .join("");
    serviceFilter.value = Array.from(services).includes(prevService) ? prevService : "all";

    // Sidebar badges
    document.getElementById("badge-hospitals").textContent = state.hospitals.length;
    document.getElementById("badge-patients").textContent = filterByGlobalHospital(state.patients).length;
    document.getElementById("badge-staff").textContent = filterByGlobalHospital(state.staff).length;
    document.getElementById("badge-appointments").textContent = filterByGlobalHospital(state.appointments).filter(
      (a) => a.status === "Planifié" || a.status === "En cours"
    ).length;
  }

  // Compute Hospital Occupancy
  function getHospitalOccupancy(hospital) {
    const hospitalBeds = state.beds.filter((b) => b.hospitalId === hospital.id);
    const occupiedTracked = hospitalBeds.filter((b) => b.status === "Occupé").length;
    const activePatients = state.patients.filter(
      (p) => p.hospitalId === hospital.id && (p.status === "Hospitalisé" || p.status === "Urgence")
    ).length;
    const occupied = Math.max(occupiedTracked, activePatients);
    const total = Math.max(hospital.totalBeds || 0, hospitalBeds.length, occupied, 1);
    const rate = Math.min(100, Math.round((occupied / total) * 100));
    return { occupied, total, rate };
  }

  // Renderers
  function renderDashboard() {
    const hospitals = activeHospitalFilter === "all"
      ? state.hospitals
      : state.hospitals.filter((h) => h.id === activeHospitalFilter);
    const patients = filterByGlobalHospital(state.patients);
    const staff = filterByGlobalHospital(state.staff);
    const appointments = filterByGlobalHospital(state.appointments);
    const beds = filterByGlobalHospital(state.beds);

    const activePatientsCount = patients.filter(
      (p) => p.status === "Hospitalisé" || p.status === "Urgence"
    ).length;
    const urgentCount = patients.filter((p) => p.status === "Urgence").length;
    const freeBeds = beds.filter((b) => b.status === "Disponible").length;
    const activeStaff = staff.filter((s) => s.availability !== "Repos").length;
    const plannedAppts = appointments.filter(
      (a) => a.status === "Planifié" || a.status === "En cours"
    ).length;

    document.getElementById("dashboard-kpis").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span>Établissements</span><span class="badge badge-info">Réseau</span></div>
        <div class="kpi-value">${hospitals.length}</div>
        <div class="kpi-meta">${hospitals.filter((h) => h.status === "Opérationnel").length} opérationnel(s)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Patients suivis</span><span class="badge ${urgentCount > 0 ? "badge-danger" : "badge-success"}">${urgentCount} urgence(s)</span></div>
        <div class="kpi-value">${patients.length}</div>
        <div class="kpi-meta">${activePatientsCount} actuellement hospitalisé(s)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Lits répertoriés</span><span class="badge badge-success">${freeBeds} libre(s)</span></div>
        <div class="kpi-value">${beds.length}</div>
        <div class="kpi-meta">${beds.filter((b) => b.status === "Occupé").length} occupé(s)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Rendez-vous actifs</span><span class="badge badge-neutral">${activeStaff} soignant(s)</span></div>
        <div class="kpi-value">${plannedAppts}</div>
        <div class="kpi-meta">Sur ${appointments.length} rendez-vous enregistrés</div>
      </div>
    `;

    const occupancyEl = document.getElementById("dashboard-occupancy");
    if (hospitals.length === 0) {
      occupancyEl.innerHTML = `<div class="empty-state">Aucun hôpital enregistré.</div>`;
    } else {
      occupancyEl.innerHTML = hospitals
        .map((h) => {
          const { occupied, total, rate } = getHospitalOccupancy(h);
          const fillClass = rate >= 85 ? "crit" : rate >= 65 ? "warn" : "";
          return `
            <div class="occupancy-item">
              <div class="occupancy-item-head">
                <strong>${escapeHtml(h.name)} (${escapeHtml(h.city)})</strong>
                <span>${occupied} / ${total} lits (${rate}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${fillClass}" style="width:${rate}%"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    const upcomingEl = document.getElementById("dashboard-appointments");
    const upcoming = appointments
      .filter((a) => a.status === "Planifié" || a.status === "En cours")
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
      .slice(0, 4);

    if (upcoming.length === 0) {
      upcomingEl.innerHTML = `<div class="empty-state">Aucun rendez-vous à venir.</div>`;
    } else {
      upcomingEl.innerHTML = upcoming
        .map((a) => {
          const patient = getPatientById(a.patientId);
          const doctor = getStaffById(a.doctorId);
          return `
            <div class="compact-item">
              <div>
                <strong>${escapeHtml(patient ? patient.name : "Patient inconnu")}</strong>
                <small>${formatDateFR(a.date)} à ${escapeHtml(a.time)} · ${escapeHtml(doctor ? doctor.name : "Médecin non assigné")}</small>
              </div>
              <span class="badge ${badgeClassForStatus(a.status)}">${escapeHtml(a.status)}</span>
            </div>
          `;
        })
        .join("");
    }

    const recentPatients = [...patients]
      .sort((a, b) => b.admissionDate.localeCompare(a.admissionDate))
      .slice(0, 5);
    const dashPatientsEl = document.getElementById("dashboard-patients");
    if (recentPatients.length === 0) {
      dashPatientsEl.innerHTML = `<div class="empty-state">Aucun patient enregistré pour cette sélection.</div>`;
    } else {
      dashPatientsEl.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Dossier</th>
              <th>Patient</th>
              <th>Hôpital</th>
              <th>Service</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            ${recentPatients
              .map((p) => {
                const hospital = getHospitalById(p.hospitalId);
                return `
                  <tr>
                    <td><strong>${escapeHtml(p.dossier)}</strong></td>
                    <td>${escapeHtml(p.name)} (${p.age} ans)</td>
                    <td>${escapeHtml(hospital ? hospital.name : "—")}</td>
                    <td>${escapeHtml(p.service)}</td>
                    <td><span class="badge ${badgeClassForStatus(p.status)}">${escapeHtml(p.status)}</span></td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      `;
    }
  }

  function renderHospitals() {
    const query = document.getElementById("search-hospitals").value.trim().toLowerCase();
    const statusFilter = document.getElementById("filter-hospital-status").value;

    let list = state.hospitals;
    if (activeHospitalFilter !== "all") {
      list = list.filter((h) => h.id === activeHospitalFilter);
    }
    if (statusFilter !== "all") {
      list = list.filter((h) => h.status === statusFilter);
    }
    if (query) {
      list = list.filter(
        (h) =>
          h.name.toLowerCase().includes(query) ||
          h.city.toLowerCase().includes(query) ||
          h.services.some((s) => s.toLowerCase().includes(query))
      );
    }

    const container = document.getElementById("hospitals-grid");
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state">Aucun hôpital ne correspond à votre recherche.</div>`;
      return;
    }

    container.innerHTML = list
      .map((h) => {
        const { occupied, total, rate } = getHospitalOccupancy(h);
        const staffCount = state.staff.filter((s) => s.hospitalId === h.id).length;
        const patientCount = state.patients.filter((p) => p.hospitalId === h.id).length;
        return `
          <article class="entity-card">
            <div class="entity-head">
              <div>
                <h3 class="entity-title">${escapeHtml(h.name)}</h3>
                <p class="entity-sub">${escapeHtml(h.city)} · ${escapeHtml(h.phone)}</p>
              </div>
              <span class="badge ${badgeClassForStatus(h.status)}">${escapeHtml(h.status)}</span>
            </div>
            <div class="entity-meta">
              <div><span>Direction</span><strong>${escapeHtml(h.director)}</strong></div>
              <div><span>Occupation</span><strong>${occupied}/${total} lits (${rate}%)</strong></div>
              <div><span>Patients suivis</span><strong>${patientCount}</strong></div>
              <div><span>Personnel</span><strong>${staffCount}</strong></div>
            </div>
            <div class="chips">
              ${h.services.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}
            </div>
            <div class="entity-actions">
              <button class="btn btn-secondary btn-xs" data-action="edit-hospital" data-id="${escapeHtml(h.id)}">Modifier</button>
              <button class="btn btn-danger btn-xs" data-action="delete-hospital" data-id="${escapeHtml(h.id)}">Supprimer</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderPatients() {
    const query = document.getElementById("search-patients").value.trim().toLowerCase();
    const statusFilter = document.getElementById("filter-patient-status").value;
    const serviceFilter = document.getElementById("filter-patient-service").value;

    let list = filterByGlobalHospital(state.patients);
    if (statusFilter !== "all") {
      list = list.filter((p) => p.status === statusFilter);
    }
    if (serviceFilter !== "all") {
      list = list.filter((p) => p.service === serviceFilter);
    }
    if (query) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.dossier.toLowerCase().includes(query) ||
          p.diagnosis.toLowerCase().includes(query)
      );
    }

    const container = document.getElementById("patients-table-container");
    if (list.length === 0) {
      container.innerHTML = `<div class="empty-state">Aucun dossier patient trouvé.</div>`;
      return;
    }

    container.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Dossier</th>
            <th>Patient</th>
            <th>Établissement</th>
            <th>Service &amp; Médecin</th>
            <th>Admission</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map((p) => {
              const hospital = getHospitalById(p.hospitalId);
              const doctor = getStaffById(p.doctorId);
              return `
                <tr>
                  <td><strong>${escapeHtml(p.dossier)}</strong></td>
                  <td>
                    <div><strong>${escapeHtml(p.name)}</strong></div>
                    <small style="color:var(--text-muted)">${p.age} ans · ${escapeHtml(p.bloodGroup)}</small>
                  </td>
                  <td>${escapeHtml(hospital ? hospital.name : "—")}</td>
                  <td>
                    <div>${escapeHtml(p.service)}</div>
                    <small style="color:var(--text-muted)">${escapeHtml(doctor ? doctor.name : "Non assigné")}</small>
                  </td>
                  <td>${formatDateFR(p.admissionDate)}</td>
                  <td><span class="badge ${badgeClassForStatus(p.status)}">${escapeHtml(p.status)}</span></td>
                  <td>
                    <div class="actions-cell">
                      <button class="btn btn-secondary btn-xs" data-action="view-patient" data-id="${escapeHtml(p.id)}">Dossier</button>
                      <button class="btn btn-secondary btn-xs" data-action="edit-patient" data-id="${escapeHtml(p.id)}">Modifier</button>
                      <button class="btn btn-danger btn-xs" data-action="delete-patient" data-id="${escapeHtml(p.id)}">Suppr.</button>
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }

  function renderStaff() {
    const query = document.getElementById("search-staff").value.trim().toLowerCase();
    const availabilityFilter = document.getElementById("filter-staff-availability").value;

    let list = filterByGlobalHospital(state.staff);
    if (availabilityFilter !== "all") {
      list = list.filter((s) => s.availability === availabilityFilter);
    }
    if (query) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.role.toLowerCase().includes(query) ||
          s.specialty.toLowerCase().includes(query)
      );
    }

    const container = document.getElementById("staff-grid");
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state">Aucun membre du personnel trouvé.</div>`;
      return;
    }

    container.innerHTML = list
      .map((s) => {
        const hospital = getHospitalById(s.hospitalId);
        return `
          <article class="entity-card">
            <div class="entity-head">
              <div>
                <h3 class="entity-title">${escapeHtml(s.name)}</h3>
                <p class="entity-sub">${escapeHtml(s.role)}</p>
              </div>
              <span class="badge ${badgeClassForStatus(s.availability)}">${escapeHtml(s.availability)}</span>
            </div>
            <div class="entity-meta">
              <div><span>Spécialité</span><strong>${escapeHtml(s.specialty)}</strong></div>
              <div><span>Téléphone</span><strong>${escapeHtml(s.phone)}</strong></div>
              <div style="grid-column:1 / -1"><span>Hôpital</span><strong>${escapeHtml(hospital ? hospital.name : "—")}</strong></div>
            </div>
            <div class="entity-actions">
              <button class="btn btn-secondary btn-xs" data-action="edit-staff" data-id="${escapeHtml(s.id)}">Modifier</button>
              <button class="btn btn-danger btn-xs" data-action="delete-staff" data-id="${escapeHtml(s.id)}">Supprimer</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAppointments() {
    const query = document.getElementById("search-appointments").value.trim().toLowerCase();
    const statusFilter = document.getElementById("filter-appointment-status").value;

    let list = filterByGlobalHospital(state.appointments);
    if (statusFilter !== "all") {
      list = list.filter((a) => a.status === statusFilter);
    }
    if (query) {
      list = list.filter((a) => {
        const patient = getPatientById(a.patientId);
        const doctor = getStaffById(a.doctorId);
        return (
          (patient && patient.name.toLowerCase().includes(query)) ||
          (doctor && doctor.name.toLowerCase().includes(query)) ||
          a.reason.toLowerCase().includes(query)
        );
      });
    }

    list = [...list].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

    const container = document.getElementById("appointments-table-container");
    if (list.length === 0) {
      container.innerHTML = `<div class="empty-state">Aucun rendez-vous trouvé.</div>`;
      return;
    }

    container.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Date &amp; Heure</th>
            <th>Patient</th>
            <th>Médecin</th>
            <th>Hôpital</th>
            <th>Motif</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map((a) => {
              const patient = getPatientById(a.patientId);
              const doctor = getStaffById(a.doctorId);
              const hospital = getHospitalById(a.hospitalId);
              return `
                <tr>
                  <td><strong>${formatDateFR(a.date)}</strong><br/><small style="color:var(--text-muted)">${escapeHtml(a.time)}</small></td>
                  <td>${escapeHtml(patient ? patient.name : "Patient supprimé")}</td>
                  <td>${escapeHtml(doctor ? doctor.name : "Non assigné")}</td>
                  <td>${escapeHtml(hospital ? hospital.name : "—")}</td>
                  <td>${escapeHtml(a.reason)}</td>
                  <td><span class="badge ${badgeClassForStatus(a.status)}">${escapeHtml(a.status)}</span></td>
                  <td>
                    <div class="actions-cell">
                      ${
                        a.status !== "Terminé"
                          ? `<button class="btn btn-secondary btn-xs" data-action="complete-appointment" data-id="${escapeHtml(a.id)}">Terminer</button>`
                          : ""
                      }
                      <button class="btn btn-secondary btn-xs" data-action="edit-appointment" data-id="${escapeHtml(a.id)}">Modifier</button>
                      <button class="btn btn-danger btn-xs" data-action="delete-appointment" data-id="${escapeHtml(a.id)}">Suppr.</button>
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }

  function renderBeds() {
    const statusFilter = document.getElementById("filter-bed-status").value;
    let list = filterByGlobalHospital(state.beds);
    if (statusFilter !== "all") {
      list = list.filter((b) => b.status === statusFilter);
    }

    const container = document.getElementById("beds-grid");
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state" style="grid-column:1 / -1">Aucun lit enregistré pour ce filtre.</div>`;
      return;
    }

    container.innerHTML = list
      .map((b) => {
        const hospital = getHospitalById(b.hospitalId);
        const patient = b.patientId ? getPatientById(b.patientId) : null;
        return `
          <article class="bed-card status-${escapeHtml(b.status)}">
            <div class="entity-head">
              <div>
                <h3 class="entity-title">${escapeHtml(b.code)}</h3>
                <p class="entity-sub">${escapeHtml(b.service)} · ${escapeHtml(hospital ? hospital.name : "—")}</p>
              </div>
              <span class="badge ${badgeClassForStatus(b.status)}">${escapeHtml(b.status)}</span>
            </div>
            <div style="font-size:0.85rem;color:var(--text-muted)">
              ${
                patient
                  ? `Occupé par <strong style="color:var(--text)">${escapeHtml(patient.name)}</strong>`
                  : b.status === "Maintenance"
                  ? "Chambre en désinfection / maintenance"
                  : "Prêt pour une nouvelle admission"
              }
            </div>
            <div class="entity-actions">
              <button class="btn btn-secondary btn-xs" data-action="edit-bed" data-id="${escapeHtml(b.id)}">Gérer</button>
              <button class="btn btn-danger btn-xs" data-action="delete-bed" data-id="${escapeHtml(b.id)}">Suppr.</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    syncGlobalFilters();
    renderDashboard();
    renderHospitals();
    renderPatients();
    renderStaff();
    renderAppointments();
    renderBeds();
  }

  // Option builders for forms
  function hospitalOptionsHtml(selectedId) {
    return state.hospitals
      .map(
        (h) =>
          `<option value="${escapeHtml(h.id)}" ${h.id === selectedId ? "selected" : ""}>${escapeHtml(h.name)} (${escapeHtml(h.city)})</option>`
      )
      .join("");
  }

  function patientOptionsHtml(selectedId, allowEmpty = false) {
    const emptyOpt = allowEmpty ? `<option value="">— Aucun patient —</option>` : "";
    return (
      emptyOpt +
      state.patients
        .map(
          (p) =>
            `<option value="${escapeHtml(p.id)}" ${p.id === selectedId ? "selected" : ""}>${escapeHtml(p.name)} (${escapeHtml(p.dossier)})</option>`
        )
        .join("")
    );
  }

  function staffOptionsHtml(selectedId) {
    return (
      `<option value="">— Non assigné —</option>` +
      state.staff
        .map(
          (s) =>
            `<option value="${escapeHtml(s.id)}" ${s.id === selectedId ? "selected" : ""}>${escapeHtml(s.name)} — ${escapeHtml(s.specialty)}</option>`
        )
        .join("")
    );
  }

  // Forms: Hospitals
  function openHospitalForm(hospitalId = null) {
    const existing = hospitalId ? getHospitalById(hospitalId) : null;
    openModal(
      existing ? "Modifier l'hôpital" : "Nouvel hôpital",
      `
      <form id="hospital-form" class="form-grid">
        <div class="form-group full">
          <label for="h-name">Nom de l'établissement</label>
          <input id="h-name" required value="${escapeHtml(existing ? existing.name : "")}" placeholder="Ex: Hôpital Saint-Antoine" />
        </div>
        <div class="form-group">
          <label for="h-city">Ville</label>
          <input id="h-city" required value="${escapeHtml(existing ? existing.city : "")}" placeholder="Ex: Marseille" />
        </div>
        <div class="form-group">
          <label for="h-phone">Téléphone</label>
          <input id="h-phone" required value="${escapeHtml(existing ? existing.phone : "")}" placeholder="Ex: 04 91 00 00 00" />
        </div>
        <div class="form-group full">
          <label for="h-address">Adresse</label>
          <input id="h-address" value="${escapeHtml(existing ? existing.address : "")}" placeholder="Adresse complète" />
        </div>
        <div class="form-group">
          <label for="h-director">Direction</label>
          <input id="h-director" required value="${escapeHtml(existing ? existing.director : "")}" placeholder="Ex: Dr. Nadia Martin" />
        </div>
        <div class="form-group">
          <label for="h-beds">Capacité totale (lits)</label>
          <input id="h-beds" type="number" min="1" required value="${existing ? existing.totalBeds : 50}" />
        </div>
        <div class="form-group">
          <label for="h-status">Statut</label>
          <select id="h-status">
            ${["Opérationnel", "Sous tension", "Saturé"]
              .map((st) => `<option ${existing && existing.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="h-services">Services (séparés par des virgules)</label>
          <input id="h-services" required value="${escapeHtml(existing ? existing.services.join(", ") : "Urgences, Médecine générale, Chirurgie")}" />
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer" : "Ajouter l'hôpital"}</button>
        </div>
      </form>
      `
    );

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("hospital-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const services = document
        .getElementById("h-services")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        id: existing ? existing.id : uid("h"),
        name: document.getElementById("h-name").value.trim(),
        city: document.getElementById("h-city").value.trim(),
        phone: document.getElementById("h-phone").value.trim(),
        address: document.getElementById("h-address").value.trim(),
        director: document.getElementById("h-director").value.trim(),
        totalBeds: Number(document.getElementById("h-beds").value) || 1,
        status: document.getElementById("h-status").value,
        services: services.length ? services : ["Médecine générale"],
      };

      if (existing) {
        state.hospitals = state.hospitals.map((h) => (h.id === existing.id ? payload : h));
        showToast("Hôpital mis à jour.");
      } else {
        state.hospitals.push(payload);
        showToast("Nouvel hôpital ajouté.");
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  // Forms: Patients
  function openPatientForm(patientId = null) {
    if (state.hospitals.length === 0) {
      showToast("Ajoutez d'abord un hôpital avant d'enregistrer un patient.");
      return;
    }
    const existing = patientId ? getPatientById(patientId) : null;
    const defaultHospital = existing
      ? existing.hospitalId
      : activeHospitalFilter !== "all"
      ? activeHospitalFilter
      : state.hospitals[0].id;
    const today = new Date().toISOString().slice(0, 10);

    openModal(
      existing ? "Modifier le dossier patient" : "Nouveau patient",
      `
      <form id="patient-form" class="form-grid">
        <div class="form-group">
          <label for="p-name">Nom complet</label>
          <input id="p-name" required value="${escapeHtml(existing ? existing.name : "")}" placeholder="Ex: Marie Laurent" />
        </div>
        <div class="form-group">
          <label for="p-dossier">N° de dossier</label>
          <input id="p-dossier" required value="${escapeHtml(existing ? existing.dossier : `PAT-2026-${String(state.patients.length + 1).padStart(3, "0")}`)}" />
        </div>
        <div class="form-group">
          <label for="p-age">Âge</label>
          <input id="p-age" type="number" min="0" max="130" required value="${existing ? existing.age : 35}" />
        </div>
        <div class="form-group">
          <label for="p-gender">Sexe</label>
          <select id="p-gender">
            ${["Féminin", "Masculin", "Autre"]
              .map((g) => `<option ${existing && existing.gender === g ? "selected" : ""}>${g}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="p-blood">Groupe sanguin</label>
          <select id="p-blood">
            ${["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]
              .map((bg) => `<option ${existing && existing.bloodGroup === bg ? "selected" : ""}>${bg}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="p-phone">Téléphone</label>
          <input id="p-phone" value="${escapeHtml(existing ? existing.phone : "")}" placeholder="06..." />
        </div>
        <div class="form-group">
          <label for="p-hospital">Hôpital</label>
          <select id="p-hospital" required>${hospitalOptionsHtml(defaultHospital)}</select>
        </div>
        <div class="form-group">
          <label for="p-service">Service</label>
          <input id="p-service" required value="${escapeHtml(existing ? existing.service : "Urgences")}" placeholder="Ex: Cardiologie" />
        </div>
        <div class="form-group">
          <label for="p-doctor">Médecin référent</label>
          <select id="p-doctor">${staffOptionsHtml(existing ? existing.doctorId : "")}</select>
        </div>
        <div class="form-group">
          <label for="p-status">Statut</label>
          <select id="p-status">
            ${["Urgence", "Hospitalisé", "En consultation", "Sorti"]
              .map((st) => `<option ${existing && existing.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="p-date">Date d'admission</label>
          <input id="p-date" type="date" required value="${escapeHtml(existing ? existing.admissionDate : today)}" />
        </div>
        <div class="form-group full">
          <label for="p-diagnosis">Motif / Diagnostic médical</label>
          <textarea id="p-diagnosis" required placeholder="Notes cliniques, symptômes, traitement...">${escapeHtml(existing ? existing.diagnosis : "")}</textarea>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer" : "Créer le dossier"}</button>
        </div>
      </form>
      `
    );

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("patient-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = {
        id: existing ? existing.id : uid("p"),
        name: document.getElementById("p-name").value.trim(),
        dossier: document.getElementById("p-dossier").value.trim(),
        age: Number(document.getElementById("p-age").value) || 0,
        gender: document.getElementById("p-gender").value,
        bloodGroup: document.getElementById("p-blood").value,
        phone: document.getElementById("p-phone").value.trim() || "—",
        hospitalId: document.getElementById("p-hospital").value,
        service: document.getElementById("p-service").value.trim(),
        doctorId: document.getElementById("p-doctor").value,
        status: document.getElementById("p-status").value,
        admissionDate: document.getElementById("p-date").value,
        diagnosis: document.getElementById("p-diagnosis").value.trim(),
      };

      if (existing) {
        state.patients = state.patients.map((p) => (p.id === existing.id ? payload : p));
        showToast("Dossier patient mis à jour.");
      } else {
        state.patients.unshift(payload);
        showToast("Nouveau patient enregistré.");
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  function openPatientDetail(patientId) {
    const p = getPatientById(patientId);
    if (!p) return;
    const hospital = getHospitalById(p.hospitalId);
    const doctor = getStaffById(p.doctorId);
    const bed = state.beds.find((b) => b.patientId === p.id);

    openModal(
      `Dossier ${p.dossier} — ${p.name}`,
      `
      <div class="detail-list">
        <div class="detail-box"><span>Âge / Sexe</span><strong>${p.age} ans · ${escapeHtml(p.gender)}</strong></div>
        <div class="detail-box"><span>Groupe sanguin</span><strong>${escapeHtml(p.bloodGroup)}</strong></div>
        <div class="detail-box"><span>Téléphone</span><strong>${escapeHtml(p.phone)}</strong></div>
        <div class="detail-box"><span>Statut</span><span class="badge ${badgeClassForStatus(p.status)}">${escapeHtml(p.status)}</span></div>
        <div class="detail-box"><span>Hôpital</span><strong>${escapeHtml(hospital ? hospital.name : "—")}</strong></div>
        <div class="detail-box"><span>Service</span><strong>${escapeHtml(p.service)}</strong></div>
        <div class="detail-box"><span>Médecin référent</span><strong>${escapeHtml(doctor ? doctor.name : "Non assigné")}</strong></div>
        <div class="detail-box"><span>Lit attribué</span><strong>${escapeHtml(bed ? `${bed.code} (${bed.service})` : "Aucun lit attribué")}</strong></div>
        <div class="detail-box full"><span>Diagnostic / Notes médicales</span><div>${escapeHtml(p.diagnosis)}</div></div>
      </div>
      <div class="form-actions" style="margin-top:16px">
        <button type="button" class="btn btn-secondary" id="detail-close-btn">Fermer</button>
        <button type="button" class="btn btn-primary" id="detail-edit-btn">Modifier le dossier</button>
      </div>
      `
    );
    document.getElementById("detail-close-btn").addEventListener("click", closeModal);
    document.getElementById("detail-edit-btn").addEventListener("click", () => {
      openPatientForm(p.id);
    });
  }

  // Forms: Staff
  function openStaffForm(staffId = null) {
    if (state.hospitals.length === 0) {
      showToast("Ajoutez d'abord un hôpital.");
      return;
    }
    const existing = staffId ? getStaffById(staffId) : null;
    const defaultHospital = existing
      ? existing.hospitalId
      : activeHospitalFilter !== "all"
      ? activeHospitalFilter
      : state.hospitals[0].id;

    openModal(
      existing ? "Modifier le membre du personnel" : "Nouveau membre du personnel",
      `
      <form id="staff-form" class="form-grid">
        <div class="form-group">
          <label for="s-name">Nom complet</label>
          <input id="s-name" required value="${escapeHtml(existing ? existing.name : "")}" placeholder="Ex: Dr. Paul Moreau" />
        </div>
        <div class="form-group">
          <label for="s-role">Fonction</label>
          <input id="s-role" required value="${escapeHtml(existing ? existing.role : "")}" placeholder="Ex: Médecin cardiologue" />
        </div>
        <div class="form-group">
          <label for="s-specialty">Spécialité / Service</label>
          <input id="s-specialty" required value="${escapeHtml(existing ? existing.specialty : "")}" placeholder="Ex: Cardiologie" />
        </div>
        <div class="form-group">
          <label for="s-phone">Téléphone</label>
          <input id="s-phone" required value="${escapeHtml(existing ? existing.phone : "")}" placeholder="06..." />
        </div>
        <div class="form-group">
          <label for="s-hospital">Hôpital</label>
          <select id="s-hospital" required>${hospitalOptionsHtml(defaultHospital)}</select>
        </div>
        <div class="form-group">
          <label for="s-availability">Disponibilité</label>
          <select id="s-availability">
            ${["En service", "De garde", "En consultation", "Repos"]
              .map((av) => `<option ${existing && existing.availability === av ? "selected" : ""}>${av}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer" : "Ajouter"}</button>
        </div>
      </form>
      `
    );

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("staff-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = {
        id: existing ? existing.id : uid("s"),
        name: document.getElementById("s-name").value.trim(),
        role: document.getElementById("s-role").value.trim(),
        specialty: document.getElementById("s-specialty").value.trim(),
        phone: document.getElementById("s-phone").value.trim(),
        hospitalId: document.getElementById("s-hospital").value,
        availability: document.getElementById("s-availability").value,
      };
      if (existing) {
        state.staff = state.staff.map((s) => (s.id === existing.id ? payload : s));
        showToast("Fiche personnel mise à jour.");
      } else {
        state.staff.push(payload);
        showToast("Membre du personnel ajouté.");
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  // Forms: Appointments
  function openAppointmentForm(appointmentId = null) {
    if (state.hospitals.length === 0 || state.patients.length === 0) {
      showToast("Il faut au moins un hôpital et un patient pour planifier un rendez-vous.");
      return;
    }
    const existing = appointmentId
      ? state.appointments.find((a) => a.id === appointmentId)
      : null;
    const defaultHospital = existing
      ? existing.hospitalId
      : activeHospitalFilter !== "all"
      ? activeHospitalFilter
      : state.hospitals[0].id;
    const today = new Date().toISOString().slice(0, 10);

    openModal(
      existing ? "Modifier le rendez-vous" : "Nouveau rendez-vous",
      `
      <form id="appointment-form" class="form-grid">
        <div class="form-group">
          <label for="a-patient">Patient</label>
          <select id="a-patient" required>${patientOptionsHtml(existing ? existing.patientId : "")}</select>
        </div>
        <div class="form-group">
          <label for="a-doctor">Médecin</label>
          <select id="a-doctor">${staffOptionsHtml(existing ? existing.doctorId : "")}</select>
        </div>
        <div class="form-group">
          <label for="a-hospital">Hôpital</label>
          <select id="a-hospital" required>${hospitalOptionsHtml(defaultHospital)}</select>
        </div>
        <div class="form-group">
          <label for="a-status">Statut</label>
          <select id="a-status">
            ${["Planifié", "En cours", "Terminé", "Annulé"]
              .map((st) => `<option ${existing && existing.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="a-date">Date</label>
          <input id="a-date" type="date" required value="${escapeHtml(existing ? existing.date : today)}" />
        </div>
        <div class="form-group">
          <label for="a-time">Heure</label>
          <input id="a-time" type="time" required value="${escapeHtml(existing ? existing.time : "10:00")}" />
        </div>
        <div class="form-group full">
          <label for="a-reason">Motif de la consultation</label>
          <input id="a-reason" required value="${escapeHtml(existing ? existing.reason : "")}" placeholder="Ex: Consultation cardiologique" />
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer" : "Planifier"}</button>
        </div>
      </form>
      `
    );

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("appointment-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = {
        id: existing ? existing.id : uid("a"),
        patientId: document.getElementById("a-patient").value,
        doctorId: document.getElementById("a-doctor").value,
        hospitalId: document.getElementById("a-hospital").value,
        status: document.getElementById("a-status").value,
        date: document.getElementById("a-date").value,
        time: document.getElementById("a-time").value,
        reason: document.getElementById("a-reason").value.trim(),
      };
      if (existing) {
        state.appointments = state.appointments.map((a) => (a.id === existing.id ? payload : a));
        showToast("Rendez-vous mis à jour.");
      } else {
        state.appointments.push(payload);
        showToast("Rendez-vous planifié.");
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  // Forms: Beds
  function openBedForm(bedId = null) {
    if (state.hospitals.length === 0) {
      showToast("Ajoutez d'abord un hôpital.");
      return;
    }
    const existing = bedId ? state.beds.find((b) => b.id === bedId) : null;
    const defaultHospital = existing
      ? existing.hospitalId
      : activeHospitalFilter !== "all"
      ? activeHospitalFilter
      : state.hospitals[0].id;

    openModal(
      existing ? `Gérer le lit ${existing.code}` : "Ajouter un lit",
      `
      <form id="bed-form" class="form-grid">
        <div class="form-group">
          <label for="b-code">Code chambre / lit</label>
          <input id="b-code" required value="${escapeHtml(existing ? existing.code : "")}" placeholder="Ex: CH-204-A" />
        </div>
        <div class="form-group">
          <label for="b-service">Service</label>
          <input id="b-service" required value="${escapeHtml(existing ? existing.service : "Médecine générale")}" />
        </div>
        <div class="form-group">
          <label for="b-hospital">Hôpital</label>
          <select id="b-hospital" required>${hospitalOptionsHtml(defaultHospital)}</select>
        </div>
        <div class="form-group">
          <label for="b-status">Statut</label>
          <select id="b-status">
            ${["Disponible", "Occupé", "Maintenance"]
              .map((st) => `<option ${existing && existing.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group full">
          <label for="b-patient">Patient attribué (si occupé)</label>
          <select id="b-patient">${patientOptionsHtml(existing ? existing.patientId : "", true)}</select>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Mettre à jour" : "Ajouter le lit"}</button>
        </div>
      </form>
      `
    );

    const statusSelect = document.getElementById("b-status");
    const patientSelect = document.getElementById("b-patient");
    patientSelect.addEventListener("change", () => {
      if (patientSelect.value) {
        statusSelect.value = "Occupé";
      } else if (statusSelect.value === "Occupé") {
        statusSelect.value = "Disponible";
      }
    });
    statusSelect.addEventListener("change", () => {
      if (statusSelect.value !== "Occupé") {
        patientSelect.value = "";
      }
    });

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("bed-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const chosenPatient = document.getElementById("b-patient").value;
      const chosenStatus = chosenPatient ? "Occupé" : document.getElementById("b-status").value;
      const payload = {
        id: existing ? existing.id : uid("b"),
        code: document.getElementById("b-code").value.trim(),
        service: document.getElementById("b-service").value.trim(),
        hospitalId: document.getElementById("b-hospital").value,
        status: chosenStatus === "Occupé" && !chosenPatient ? "Disponible" : chosenStatus,
        patientId: chosenPatient,
      };
      if (existing) {
        state.beds = state.beds.map((b) => (b.id === existing.id ? payload : b));
        showToast("Lit mis à jour.");
      } else {
        state.beds.push(payload);
        showToast("Lit ajouté.");
      }
      saveState();
      closeModal();
      renderAll();
    });
  }

  // Event listeners
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.goto));
  });

  document.getElementById("open-sidebar-btn").addEventListener("click", openSidebar);
  document.getElementById("close-sidebar-btn").addEventListener("click", closeSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);

  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  globalHospitalFilter.addEventListener("change", () => {
    activeHospitalFilter = globalHospitalFilter.value;
    renderAll();
  });

  // Toolbar filters
  ["search-hospitals", "filter-hospital-status"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderHospitals)
  );
  ["search-patients", "filter-patient-status", "filter-patient-service"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderPatients)
  );
  ["search-staff", "filter-staff-availability"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderStaff)
  );
  ["search-appointments", "filter-appointment-status"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderAppointments)
  );
  document.getElementById("filter-bed-status").addEventListener("change", renderBeds);

  // Add buttons
  document.getElementById("add-hospital-btn").addEventListener("click", () => openHospitalForm());
  document.getElementById("add-patient-btn").addEventListener("click", () => openPatientForm());
  document.getElementById("quick-add-patient-btn").addEventListener("click", () => openPatientForm());
  document.getElementById("add-staff-btn").addEventListener("click", () => openStaffForm());
  document.getElementById("add-appointment-btn").addEventListener("click", () => openAppointmentForm());
  document.getElementById("quick-add-appointment-btn").addEventListener("click", () => openAppointmentForm());
  document.getElementById("add-bed-btn").addEventListener("click", () => openBedForm());

  // Delegated card/table actions
  document.getElementById("main-content").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;

    switch (action) {
      case "edit-hospital":
        openHospitalForm(id);
        break;
      case "delete-hospital": {
        const hospital = getHospitalById(id);
        openConfirmModal(
          "Supprimer l'hôpital",
          `Voulez-vous vraiment supprimer « ${hospital ? hospital.name : "cet hôpital"} » ainsi que ses lits associés ?`,
          () => {
            state.hospitals = state.hospitals.filter((h) => h.id !== id);
            state.beds = state.beds.filter((b) => b.hospitalId !== id);
            saveState();
            renderAll();
            showToast("Hôpital supprimé.");
          }
        );
        break;
      }
      case "view-patient":
        openPatientDetail(id);
        break;
      case "edit-patient":
        openPatientForm(id);
        break;
      case "delete-patient": {
        const patient = getPatientById(id);
        openConfirmModal(
          "Supprimer le dossier patient",
          `Voulez-vous supprimer le dossier de ${patient ? patient.name : "ce patient"} ?`,
          () => {
            state.patients = state.patients.filter((p) => p.id !== id);
            state.appointments = state.appointments.filter((a) => a.patientId !== id);
            state.beds = state.beds.map((b) =>
              b.patientId === id ? { ...b, status: "Disponible", patientId: "" } : b
            );
            saveState();
            renderAll();
            showToast("Dossier patient supprimé.");
          }
        );
        break;
      }
      case "edit-staff":
        openStaffForm(id);
        break;
      case "delete-staff": {
        const member = getStaffById(id);
        openConfirmModal(
          "Supprimer le membre",
          `Voulez-vous retirer ${member ? member.name : "ce membre"} du personnel ?`,
          () => {
            state.staff = state.staff.filter((s) => s.id !== id);
            saveState();
            renderAll();
            showToast("Membre du personnel supprimé.");
          }
        );
        break;
      }
      case "complete-appointment":
        state.appointments = state.appointments.map((a) =>
          a.id === id ? { ...a, status: "Terminé" } : a
        );
        saveState();
        renderAll();
        showToast("Rendez-vous marqué comme terminé.");
        break;
      case "edit-appointment":
        openAppointmentForm(id);
        break;
      case "delete-appointment":
        openConfirmModal(
          "Supprimer le rendez-vous",
          "Voulez-vous vraiment supprimer ce rendez-vous ?",
          () => {
            state.appointments = state.appointments.filter((a) => a.id !== id);
            saveState();
            renderAll();
            showToast("Rendez-vous supprimé.");
          }
        );
        break;
      case "edit-bed":
        openBedForm(id);
        break;
      case "delete-bed":
        openConfirmModal(
          "Supprimer le lit",
          "Voulez-vous supprimer ce lit de la liste ?",
          () => {
            state.beds = state.beds.filter((b) => b.id !== id);
            saveState();
            renderAll();
            showToast("Lit supprimé.");
          }
        );
        break;
    }
  });

  // Export & Reset
  document.getElementById("export-data-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medigest-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Données exportées en JSON.");
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    openConfirmModal(
      "Réinitialiser les données",
      "Toutes vos modifications locales seront remplacées par les données de démonstration initiales.",
      () => {
        state = createInitialData();
        activeHospitalFilter = "all";
        saveState();
        renderAll();
        showToast("Données de démonstration restaurées.");
      }
    );
  });

  // Initial render
  renderAll();
})();
