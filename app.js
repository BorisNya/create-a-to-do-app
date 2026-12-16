(() => {
  "use strict";

  const STORAGE_KEY = "medigest_saas_data_v2";
  const SESSION_KEY = "medigest_saas_session_v2";
  const DB_CONFIG_KEY = "medigest_saas_db_config_v1";

  const ROLE_LABELS = {
    SUPER_ADMIN: "Super Utilisateur",
    DG: "Directeur Général",
    SERVICE_HEAD: "Responsable de service",
  };

  const ROLE_BADGES = {
    SUPER_ADMIN: "badge-purple",
    DG: "badge-info",
    SERVICE_HEAD: "badge-success",
  };

  const PLAN_FEES = {
    Essentiel: 490,
    Pro: 1290,
    "CHU / Entreprise": 2890,
  };

  function createInitialData() {
    return {
      hospitals: [
        {
          id: "h1",
          name: "Hôpital Européen Georges-Pompidou (AP-HP)",
          finess: "750100232",
          siret: "26750045201234",
          city: "Paris",
          address: "20 Rue Leblanc, 75015 Paris",
          phone: "01 56 09 20 00",
          plan: "CHU / Entreprise",
          monthlyFee: 2890,
          status: "Actif",
          totalBeds: 720,
          createdAt: "2026-01-10",
        },
        {
          id: "h2",
          name: "CHU de Lille — Hôpital Claude-Huriez",
          finess: "590780193",
          siret: "26590671900017",
          city: "Lille",
          address: "Rue Michel Polonovski, 59000 Lille",
          phone: "03 20 44 59 62",
          plan: "CHU / Entreprise",
          monthlyFee: 2890,
          status: "Sous tension",
          totalBeds: 540,
          createdAt: "2026-02-04",
        },
        {
          id: "h3",
          name: "Polyclinique Bordeaux Nord Aquitaine",
          finess: "330781220",
          siret: "45620198700028",
          city: "Bordeaux",
          address: "15 Rue Claude Boucher, 33300 Bordeaux",
          phone: "05 56 43 73 73",
          plan: "Pro",
          monthlyFee: 1290,
          status: "Actif",
          totalBeds: 260,
          createdAt: "2026-03-18",
        },
      ],
      users: [
        {
          id: "u_super",
          name: "Boris Nya (Super Admin)",
          email: "superadmin@medigest-saas.fr",
          password: "Admin2026!",
          role: "SUPER_ADMIN",
          hospitalId: null,
          serviceId: null,
          staffId: null,
          phone: "01 86 95 10 00",
          active: true,
        },
        {
          id: "u_dg_1",
          name: "Pr. Jean-Luc Delacroix",
          email: "dg.pompidou@aphp-gest.fr",
          password: "DgParis2026!",
          role: "DG",
          hospitalId: "h1",
          serviceId: null,
          staffId: null,
          phone: "01 56 09 20 05",
          active: true,
        },
        {
          id: "u_dg_2",
          name: "Dr. Claire Vandenberghe",
          email: "dg.lille@chu-lille-gest.fr",
          password: "DgLille2026!",
          role: "DG",
          hospitalId: "h2",
          serviceId: null,
          staffId: null,
          phone: "03 20 44 59 10",
          active: true,
        },
        {
          id: "u_dg_3",
          name: "M. Philippe Castera",
          email: "dg.bordeaux@pbna-gest.fr",
          password: "DgBordeaux2026!",
          role: "DG",
          hospitalId: "h3",
          serviceId: null,
          staffId: null,
          phone: "05 56 43 73 01",
          active: true,
        },
        {
          id: "u_srv_1",
          name: "Dr. Aminata Diallo",
          email: "a.diallo@aphp-gest.fr",
          password: "Chef2026!",
          role: "SERVICE_HEAD",
          hospitalId: "h1",
          serviceId: "srv1",
          staffId: "st1",
          phone: "01 56 09 24 10",
          active: true,
        },
        {
          id: "u_srv_2",
          name: "Pr. Julien Mercier",
          email: "j.mercier@aphp-gest.fr",
          password: "Chef2026!",
          role: "SERVICE_HEAD",
          hospitalId: "h1",
          serviceId: "srv2",
          staffId: "st2",
          phone: "01 56 09 28 40",
          active: true,
        },
      ],
      services: [
        {
          id: "srv1",
          hospitalId: "h1",
          name: "Service d'Accueil des Urgences (SAU)",
          code: "SAU-01",
          building: "Pôle A — Rez-de-chaussée",
          bedsCapacity: 42,
          headStaffId: "st1",
          status: "Opérationnel",
          description: "Prise en charge des urgences vitales et traumatologiques 24h/24.",
        },
        {
          id: "srv2",
          hospitalId: "h1",
          name: "Cardiologie & Soins Intensifs (USIC)",
          code: "CAR-02",
          building: "Pôle C — 3e étage",
          bedsCapacity: 56,
          headStaffId: "st2",
          status: "Opérationnel",
          description: "Insuffisance cardiaque, coronarographie et rythmologie.",
        },
        {
          id: "srv3",
          hospitalId: "h1",
          name: "Chirurgie Viscérale & Digestive",
          code: "CHV-03",
          building: "Pôle B — 2e étage",
          bedsCapacity: 38,
          headStaffId: "st3",
          status: "Opérationnel",
          description: "Interventions programmées et chirurgie laparoscopique.",
        },
        {
          id: "srv4",
          hospitalId: "h2",
          name: "Neurologie & Unité Neuro-Vasculaire",
          code: "NEU-01",
          building: "Aile Est — 4e étage",
          bedsCapacity: 45,
          headStaffId: "st5",
          status: "Saturé",
          description: "Prise en charge aiguë des AVC et pathologies neurodégénératives.",
        },
        {
          id: "srv5",
          hospitalId: "h2",
          name: "Pneumologie & Réanimation Respiratoire",
          code: "PNE-02",
          building: "Aile Nord — 2e étage",
          bedsCapacity: 34,
          headStaffId: "st6",
          status: "Opérationnel",
          description: "Insuffisances respiratoires et endoscopie bronchique.",
        },
        {
          id: "srv6",
          hospitalId: "h3",
          name: "Chirurgie Orthopédique & Traumatologie",
          code: "ORT-01",
          building: "Bâtiment Principal — 1er étage",
          bedsCapacity: 40,
          headStaffId: "st7",
          status: "Opérationnel",
          description: "Prothèses articulaires et chirurgie du sport.",
        },
      ],
      staff: [
        {
          id: "st1",
          hospitalId: "h1",
          serviceId: "srv1",
          name: "Dr. Aminata Diallo",
          role: "Responsable de service",
          specialty: "Médecine d'urgence",
          phone: "01 56 09 24 10",
          email: "a.diallo@aphp-gest.fr",
          availability: "En service",
          isServiceHead: true,
          userId: "u_srv_1",
        },
        {
          id: "st2",
          hospitalId: "h1",
          serviceId: "srv2",
          name: "Pr. Julien Mercier",
          role: "Responsable de service",
          specialty: "Cardiologie interventionnelle",
          phone: "01 56 09 28 40",
          email: "j.mercier@aphp-gest.fr",
          availability: "En consultation",
          isServiceHead: true,
          userId: "u_srv_2",
        },
        {
          id: "st3",
          hospitalId: "h1",
          serviceId: "srv3",
          name: "Dr. Marc-Antoine Lefèvre",
          role: "Responsable de service",
          specialty: "Chirurgie digestive",
          phone: "01 56 09 25 18",
          email: "ma.lefevre@aphp-gest.fr",
          availability: "En service",
          isServiceHead: true,
          userId: null,
        },
        {
          id: "st4",
          hospitalId: "h1",
          serviceId: "srv1",
          name: "Lucie Petit",
          role: "Infirmier(ère) major",
          specialty: "Soins d'urgence",
          phone: "06 31 90 12 44",
          email: "l.petit@aphp-gest.fr",
          availability: "De garde",
          isServiceHead: false,
          userId: null,
        },
        {
          id: "st5",
          hospitalId: "h2",
          serviceId: "srv4",
          name: "Dr. Camille Bernard",
          role: "Responsable de service",
          specialty: "Neurologie vasculaire",
          phone: "03 20 44 51 12",
          email: "c.bernard@chu-lille-gest.fr",
          availability: "De garde",
          isServiceHead: true,
          userId: null,
        },
        {
          id: "st6",
          hospitalId: "h2",
          serviceId: "srv5",
          name: "Dr. Henri Deschamps",
          role: "Responsable de service",
          specialty: "Pneumologie",
          phone: "03 20 44 53 09",
          email: "h.deschamps@chu-lille-gest.fr",
          availability: "En service",
          isServiceHead: true,
          userId: null,
        },
        {
          id: "st7",
          hospitalId: "h3",
          serviceId: "srv6",
          name: "Dr. Thomas Girard",
          role: "Responsable de service",
          specialty: "Chirurgie orthopédique",
          phone: "05 56 43 74 20",
          email: "t.girard@pbna-gest.fr",
          availability: "En service",
          isServiceHead: true,
          userId: null,
        },
      ],
      patients: [
        {
          id: "p1",
          hospitalId: "h1",
          serviceId: "srv2",
          doctorId: "st2",
          dossier: "HEGP-2026-0142",
          name: "Nadia Benali",
          age: 58,
          gender: "Féminin",
          bloodGroup: "O+",
          phone: "06 11 22 33 44",
          status: "Hospitalisé",
          admissionDate: "2026-12-14",
          diagnosis: "Fibrillation auriculaire paroxystique — télémétrie en cours",
        },
        {
          id: "p2",
          hospitalId: "h1",
          serviceId: "srv1",
          doctorId: "st1",
          dossier: "HEGP-2026-0143",
          name: "Lucas Fontaine",
          age: 29,
          gender: "Masculin",
          bloodGroup: "A+",
          phone: "06 23 45 67 89",
          status: "Urgence",
          admissionDate: "2026-12-16",
          diagnosis: "Fracture déplacée du radius distal droit — attente bloc",
        },
        {
          id: "p3",
          hospitalId: "h2",
          serviceId: "srv4",
          doctorId: "st5",
          dossier: "CHUL-2026-0891",
          name: "Hélène Dubois",
          age: 67,
          gender: "Féminin",
          bloodGroup: "B-",
          phone: "06 98 76 54 32",
          status: "Hospitalisé",
          admissionDate: "2026-12-13",
          diagnosis: "AVC ischémique sylvien gauche — thrombolyse réalisée",
        },
        {
          id: "p4",
          hospitalId: "h3",
          serviceId: "srv6",
          doctorId: "st7",
          dossier: "PBNA-2026-0304",
          name: "Karim Ouali",
          age: 41,
          gender: "Masculin",
          bloodGroup: "AB+",
          phone: "06 44 55 66 77",
          status: "En consultation",
          admissionDate: "2026-12-16",
          diagnosis: "Rupture LCA genou gauche — bilan pré-opératoire",
        },
      ],
      appointments: [
        {
          id: "a1",
          hospitalId: "h1",
          serviceId: "srv2",
          patientId: "p1",
          doctorId: "st2",
          date: "2026-12-16",
          time: "18:30",
          reason: "Échocardiographie transthoracique de contrôle",
          status: "Planifié",
        },
        {
          id: "a2",
          hospitalId: "h1",
          serviceId: "srv1",
          patientId: "p2",
          doctorId: "st1",
          date: "2026-12-16",
          time: "17:50",
          reason: "Validation radiologique pré-opératoire",
          status: "En cours",
        },
        {
          id: "a3",
          hospitalId: "h2",
          serviceId: "srv4",
          patientId: "p3",
          doctorId: "st5",
          date: "2026-12-17",
          time: "09:30",
          reason: "IRM cérébrale de contrôle à J+4",
          status: "Planifié",
        },
        {
          id: "a4",
          hospitalId: "h3",
          serviceId: "srv6",
          patientId: "p4",
          doctorId: "st7",
          date: "2026-12-17",
          time: "11:00",
          reason: "Consultation anesthésie & programmation ligamentoplastie",
          status: "Planifié",
        },
      ],
      beds: [
        { id: "b1", hospitalId: "h1", serviceId: "srv2", code: "USIC-301", status: "Occupé", patientId: "p1" },
        { id: "b2", hospitalId: "h1", serviceId: "srv2", code: "USIC-302", status: "Disponible", patientId: "" },
        { id: "b3", hospitalId: "h1", serviceId: "srv1", code: "SAU-BOX-04", status: "Occupé", patientId: "p2" },
        { id: "b4", hospitalId: "h1", serviceId: "srv3", code: "CHV-205", status: "Maintenance", patientId: "" },
        { id: "b5", hospitalId: "h2", serviceId: "srv4", code: "UNV-402", status: "Occupé", patientId: "p3" },
        { id: "b6", hospitalId: "h2", serviceId: "srv5", code: "PNE-210", status: "Disponible", patientId: "" },
        { id: "b7", hospitalId: "h3", serviceId: "srv6", code: "ORT-112", status: "Disponible", patientId: "" },
      ],
    };
  }

  let state = loadState();
  let currentUserId = loadSessionUserId();
  let currentView = "dashboard";
  let superAdminHospitalFilter = "all";
  let dbConfig = loadDbConfig();
  let lastSyncedIds = snapshotIds(state);
  let isSyncingDb = false;

  // DOM References
  const authScreen = document.getElementById("auth-screen");
  const appShell = document.getElementById("app-shell");
  const loginForm = document.getElementById("login-form");
  const loginEmailInput = document.getElementById("login-email");
  const loginPasswordInput = document.getElementById("login-password");
  const loginError = document.getElementById("login-error");
  const quickAccountsList = document.getElementById("quick-accounts-list");
  const authDbBadge = document.getElementById("auth-db-badge");
  const authDbConfigBtn = document.getElementById("auth-db-config-btn");
  const sidebarDbBtn = document.getElementById("sidebar-db-btn");
  const sidebarDbLabel = document.getElementById("sidebar-db-label");

  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const sidebarTenantLabel = document.getElementById("sidebar-tenant-label");
  const sessionUserName = document.getElementById("session-user-name");
  const sessionUserEmail = document.getElementById("session-user-email");
  const sessionRoleBadge = document.getElementById("session-role-badge");
  const superadminTenantSwitcher = document.getElementById("superadmin-tenant-switcher");
  const globalHospitalFilter = document.getElementById("global-hospital-filter");
  const navMenu = document.getElementById("nav-menu");
  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");
  const topbarActions = document.getElementById("topbar-actions");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const toastContainer = document.getElementById("toast-container");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.hospitals) && Array.isArray(parsed.users)) {
          return parsed;
        }
      }
    } catch (_) {
      // Fallback
    }
    return createInitialData();
  }

  function saveState(skipRemoteSync = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota errors
    }
    if (!skipRemoteSync && isDbConnected()) {
      syncDiffToSupabase();
    }
  }

  function snapshotIds(data) {
    const tables = ["hospitals", "users", "services", "staff", "patients", "appointments", "beds"];
    const snap = {};
    tables.forEach((t) => {
      snap[t] = (data[t] || []).map((r) => r.id);
    });
    return snap;
  }

  function loadDbConfig() {
    try {
      const raw = localStorage.getItem(DB_CONFIG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.url && parsed.anonKey) {
          return parsed;
        }
      }
    } catch (_) {
      // Ignore
    }
    return null;
  }

  function saveDbConfig(cfg) {
    dbConfig = cfg;
    try {
      if (cfg) localStorage.setItem(DB_CONFIG_KEY, JSON.stringify(cfg));
      else localStorage.removeItem(DB_CONFIG_KEY);
    } catch (_) {
      // Ignore
    }
    updateDbStatusUI();
  }

  function isDbConnected() {
    return Boolean(dbConfig && dbConfig.url && dbConfig.anonKey);
  }

  function updateDbStatusUI() {
    if (isDbConnected()) {
      authDbBadge.textContent = "Connectée : Supabase (PostgreSQL)";
      authDbBadge.className = "badge badge-success";
      authDbConfigBtn.textContent = "Gérer la base";
      sidebarDbLabel.textContent = isSyncingDb ? "Base : Synchronisation..." : "Base : Supabase (En ligne)";
    } else {
      authDbBadge.textContent = "Stockage local (navigateur)";
      authDbBadge.className = "badge badge-warning";
      authDbConfigBtn.textContent = "Connecter une base";
      sidebarDbLabel.textContent = "Base : Locale (Navigateur)";
    }
  }

  const DB_MAPPERS = {
    hospitals: {
      toDb: (r) => ({
        id: r.id,
        name: r.name,
        finess: r.finess || "",
        siret: r.siret || "",
        city: r.city || "",
        address: r.address || "",
        phone: r.phone || "",
        plan: r.plan || "Pro",
        monthly_fee: Number(r.monthlyFee) || 0,
        status: r.status || "Actif",
        total_beds: Number(r.totalBeds) || 0,
        created_at: r.createdAt || "",
      }),
      fromDb: (r) => ({
        id: r.id,
        name: r.name,
        finess: r.finess || "",
        siret: r.siret || "",
        city: r.city || "",
        address: r.address || "",
        phone: r.phone || "",
        plan: r.plan || "Pro",
        monthlyFee: Number(r.monthly_fee) || 0,
        status: r.status || "Actif",
        totalBeds: Number(r.total_beds) || 0,
        createdAt: r.created_at || "",
      }),
    },
    users: {
      toDb: (r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        password: r.password,
        role: r.role,
        hospital_id: r.hospitalId || null,
        service_id: r.serviceId || null,
        staff_id: r.staffId || null,
        phone: r.phone || "",
        active: Boolean(r.active),
      }),
      fromDb: (r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        password: r.password,
        role: r.role,
        hospitalId: r.hospital_id || null,
        serviceId: r.service_id || null,
        staffId: r.staff_id || null,
        phone: r.phone || "",
        active: r.active !== false,
      }),
    },
    services: {
      toDb: (r) => ({
        id: r.id,
        hospital_id: r.hospitalId,
        name: r.name,
        code: r.code,
        building: r.building || "",
        beds_capacity: Number(r.bedsCapacity) || 0,
        head_staff_id: r.headStaffId || "",
        status: r.status || "Opérationnel",
        description: r.description || "",
      }),
      fromDb: (r) => ({
        id: r.id,
        hospitalId: r.hospital_id,
        name: r.name,
        code: r.code,
        building: r.building || "",
        bedsCapacity: Number(r.beds_capacity) || 0,
        headStaffId: r.head_staff_id || "",
        status: r.status || "Opérationnel",
        description: r.description || "",
      }),
    },
    staff: {
      toDb: (r) => ({
        id: r.id,
        hospital_id: r.hospitalId,
        service_id: r.serviceId || "",
        name: r.name,
        role: r.role,
        specialty: r.specialty || "",
        phone: r.phone || "",
        email: r.email || "",
        availability: r.availability || "En service",
        is_service_head: Boolean(r.isServiceHead),
        user_id: r.userId || null,
      }),
      fromDb: (r) => ({
        id: r.id,
        hospitalId: r.hospital_id,
        serviceId: r.service_id || "",
        name: r.name,
        role: r.role,
        specialty: r.specialty || "",
        phone: r.phone || "",
        email: r.email || "",
        availability: r.availability || "En service",
        isServiceHead: Boolean(r.is_service_head),
        userId: r.user_id || null,
      }),
    },
    patients: {
      toDb: (r) => ({
        id: r.id,
        hospital_id: r.hospitalId,
        service_id: r.serviceId || "",
        doctor_id: r.doctorId || "",
        dossier: r.dossier,
        name: r.name,
        age: Number(r.age) || 0,
        gender: r.gender || "",
        blood_group: r.bloodGroup || "",
        phone: r.phone || "",
        status: r.status || "En consultation",
        admission_date: r.admissionDate || "",
        diagnosis: r.diagnosis || "",
      }),
      fromDb: (r) => ({
        id: r.id,
        hospitalId: r.hospital_id,
        serviceId: r.service_id || "",
        doctorId: r.doctor_id || "",
        dossier: r.dossier,
        name: r.name,
        age: Number(r.age) || 0,
        gender: r.gender || "",
        bloodGroup: r.blood_group || "",
        phone: r.phone || "",
        status: r.status || "En consultation",
        admissionDate: r.admission_date || "",
        diagnosis: r.diagnosis || "",
      }),
    },
    appointments: {
      toDb: (r) => ({
        id: r.id,
        hospital_id: r.hospitalId,
        service_id: r.serviceId || "",
        patient_id: r.patientId,
        doctor_id: r.doctorId || "",
        date: r.date,
        time: r.time,
        reason: r.reason || "",
        status: r.status || "Planifié",
      }),
      fromDb: (r) => ({
        id: r.id,
        hospitalId: r.hospital_id,
        serviceId: r.service_id || "",
        patientId: r.patient_id,
        doctorId: r.doctor_id || "",
        date: r.date,
        time: r.time,
        reason: r.reason || "",
        status: r.status || "Planifié",
      }),
    },
    beds: {
      toDb: (r) => ({
        id: r.id,
        hospital_id: r.hospitalId,
        service_id: r.serviceId || "",
        code: r.code,
        status: r.status || "Disponible",
        patient_id: r.patientId || "",
      }),
      fromDb: (r) => ({
        id: r.id,
        hospitalId: r.hospital_id,
        serviceId: r.service_id || "",
        code: r.code,
        status: r.status || "Disponible",
        patientId: r.patient_id || "",
      }),
    },
  };

  async function supabaseRequest(cfg, endpoint, options = {}) {
    const cleanUrl = cfg.url.replace(/\/+$/, "");
    const headers = {
      apikey: cfg.anonKey,
      Authorization: `Bearer ${cfg.anonKey}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    };
    const response = await fetch(`${cleanUrl}/rest/v1/${endpoint}`, {
      ...options,
      headers,
    });
    if (!response.ok) {
      let msg = `Erreur HTTP ${response.status}`;
      try {
        const body = await response.json();
        if (body && body.message) msg = body.message;
      } catch (_) {
        // Ignore parse error
      }
      throw new Error(msg);
    }
    if (response.status === 204) return null;
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }

  async function pullFromSupabase(cfg = dbConfig, silent = false) {
    if (!cfg || !cfg.url || !cfg.anonKey) return { ok: false };
    const tables = Object.keys(DB_MAPPERS);
    isSyncingDb = true;
    updateDbStatusUI();
    try {
      const results = await Promise.all(
        tables.map((t) => supabaseRequest(cfg, `${t}?select=*`))
      );
      const remoteData = {};
      let totalRows = 0;
      tables.forEach((t, idx) => {
        const rows = Array.isArray(results[idx]) ? results[idx] : [];
        totalRows += rows.length;
        remoteData[t] = rows.map(DB_MAPPERS[t].fromDb);
      });

      if (totalRows > 0 && remoteData.users.length > 0) {
        state = remoteData;
        lastSyncedIds = snapshotIds(state);
        saveState(true);
        renderAuthOrApp();
        if (!silent) showToast("Données chargées depuis Supabase.");
      } else if (!silent) {
        showToast("Connexion réussie : la base Supabase est vide.");
      }
      return { ok: true, totalRows };
    } catch (err) {
      if (!silent) showToast(`Erreur Supabase : ${err.message}`);
      return { ok: false, error: err.message };
    } finally {
      isSyncingDb = false;
      updateDbStatusUI();
    }
  }

  async function pushAllToSupabase(cfg = dbConfig) {
    if (!cfg || !cfg.url || !cfg.anonKey) return { ok: false };
    const tables = Object.keys(DB_MAPPERS);
    isSyncingDb = true;
    updateDbStatusUI();
    try {
      for (const t of tables) {
        const rows = (state[t] || []).map(DB_MAPPERS[t].toDb);
        if (rows.length > 0) {
          await supabaseRequest(cfg, `${t}?on_conflict=id`, {
            method: "POST",
            headers: { Prefer: "resolution=merge-duplicates" },
            body: JSON.stringify(rows),
          });
        }
      }
      lastSyncedIds = snapshotIds(state);
      showToast("Toutes les données ont été envoyées vers Supabase.");
      return { ok: true };
    } catch (err) {
      showToast(`Échec d'envoi Supabase : ${err.message}`);
      return { ok: false, error: err.message };
    } finally {
      isSyncingDb = false;
      updateDbStatusUI();
    }
  }

  async function syncDiffToSupabase() {
    if (!isDbConnected()) return;
    const tables = Object.keys(DB_MAPPERS);
    isSyncingDb = true;
    updateDbStatusUI();
    try {
      for (const t of tables) {
        const currentRows = state[t] || [];
        const currentIds = new Set(currentRows.map((r) => r.id));
        const removedIds = (lastSyncedIds[t] || []).filter((id) => !currentIds.has(id));
        if (removedIds.length > 0) {
          await supabaseRequest(dbConfig, `${t}?id=in.(${removedIds.map(encodeURIComponent).join(",")})`, {
            method: "DELETE",
          });
        }
        if (currentRows.length > 0) {
          await supabaseRequest(dbConfig, `${t}?on_conflict=id`, {
            method: "POST",
            headers: { Prefer: "resolution=merge-duplicates" },
            body: JSON.stringify(currentRows.map(DB_MAPPERS[t].toDb)),
          });
        }
      }
      lastSyncedIds = snapshotIds(state);
    } catch (err) {
      showToast(`Synchronisation Supabase impossible : ${err.message}`);
    } finally {
      isSyncingDb = false;
      updateDbStatusUI();
    }
  }

  function loadSessionUserId() {
    try {
      return localStorage.getItem(SESSION_KEY) || null;
    } catch (_) {
      return null;
    }
  }

  function saveSessionUserId(id) {
    try {
      if (id) localStorage.setItem(SESSION_KEY, id);
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {
      // Ignore
    }
  }

  function getCurrentUser() {
    if (!currentUserId) return null;
    return state.users.find((u) => u.id === currentUserId && u.active) || null;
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
    setTimeout(() => toast.remove(), 3200);
  }

  function formatDateFR(isoDate) {
    if (!isoDate) return "—";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function formatCurrencyEUR(amount) {
    return `${Number(amount || 0).toLocaleString("fr-FR")} €`;
  }

  // Lookup helpers
  function getHospitalById(id) {
    return state.hospitals.find((h) => h.id === id) || null;
  }

  function getServiceById(id) {
    return state.services.find((s) => s.id === id) || null;
  }

  function getStaffById(id) {
    return state.staff.find((s) => s.id === id) || null;
  }

  function getPatientById(id) {
    return state.patients.find((p) => p.id === id) || null;
  }

  function getDgForHospital(hospitalId) {
    return state.users.find((u) => u.role === "DG" && u.hospitalId === hospitalId) || null;
  }

  // Tenant & Role Scoping
  function getScopedHospitalId() {
    const user = getCurrentUser();
    if (!user) return null;
    if (user.role === "SUPER_ADMIN") {
      return superAdminHospitalFilter === "all" ? null : superAdminHospitalFilter;
    }
    return user.hospitalId;
  }

  function scopeList(items) {
    const user = getCurrentUser();
    if (!user) return [];
    const hospitalId = getScopedHospitalId();
    let result = hospitalId ? items.filter((item) => item.hospitalId === hospitalId) : items;
    if (user.role === "SERVICE_HEAD" && user.serviceId) {
      result = result.filter((item) => item.serviceId === user.serviceId || item.id === user.serviceId);
    }
    return result;
  }

  function canManageHospitals() {
    const user = getCurrentUser();
    return user && user.role === "SUPER_ADMIN";
  }

  function canManageServicesAndStaff() {
    const user = getCurrentUser();
    return user && (user.role === "DG" || user.role === "SUPER_ADMIN");
  }

  function badgeClassForStatus(status) {
    switch (status) {
      case "Actif":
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
      case "Suspendu":
      case "Saturé":
      case "Urgence":
      case "Annulé":
      case "Inactif":
        return "badge-danger";
      case "En consultation":
      case "Planifié":
      case "Occupé":
        return "badge-info";
      default:
        return "badge-neutral";
    }
  }

  // Auth Screen
  function renderQuickAccounts() {
    const activeUsers = state.users.filter((u) => u.active);
    quickAccountsList.innerHTML = activeUsers
      .map((u) => {
        const hospital = u.hospitalId ? getHospitalById(u.hospitalId) : null;
        const service = u.serviceId ? getServiceById(u.serviceId) : null;
        const contextText = hospital
          ? service
            ? `${hospital.name} · ${service.name}`
            : hospital.name
          : "Administration globale de toutes les sociétés";

        return `
          <div class="quick-account-item">
            <div class="quick-account-info">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px">
                <strong>${escapeHtml(u.name)}</strong>
                <span class="badge ${ROLE_BADGES[u.role]}">${ROLE_LABELS[u.role]}</span>
              </div>
              <small>${escapeHtml(contextText)}</small>
              <small>${escapeHtml(u.email)} · Mot de passe : <code>${escapeHtml(u.password)}</code></small>
            </div>
            <button type="button" class="btn btn-secondary btn-xs" data-quick-login="${escapeHtml(u.id)}">
              Tester
            </button>
          </div>
        `;
      })
      .join("");
  }

  function attemptLogin(email, password) {
    const normalized = email.trim().toLowerCase();
    const user = state.users.find(
      (u) => u.email.toLowerCase() === normalized && u.password === password
    );
    if (!user) {
      return { ok: false, error: "Identifiants invalides. Vérifiez votre e-mail et votre mot de passe." };
    }
    if (!user.active) {
      return { ok: false, error: "Ce compte utilisateur est désactivé par l'administrateur." };
    }
    if (user.hospitalId) {
      const hospital = getHospitalById(user.hospitalId);
      if (!hospital) {
        return { ok: false, error: "L'établissement associé à ce compte est introuvable." };
      }
      if (hospital.status === "Suspendu") {
        return { ok: false, error: `L'établissement « ${hospital.name} » est actuellement suspendu.` };
      }
    }
    currentUserId = user.id;
    saveSessionUserId(user.id);
    superAdminHospitalFilter = "all";
    currentView = "dashboard";
    return { ok: true, user };
  }

  function logout() {
    currentUserId = null;
    saveSessionUserId(null);
    closeSidebar();
    renderAuthOrApp();
    showToast("Vous êtes déconnecté.");
  }

  // Navigation builder per Role
  function getMenuItemsForUser(user) {
    if (user.role === "SUPER_ADMIN") {
      return [
        { id: "dashboard", label: "Tableau de bord SaaS", badge: null, icon: "grid" },
        { id: "hospitals", label: "Hôpitaux (Sociétés)", badge: state.hospitals.length, icon: "hospital" },
        { id: "directors", label: "Directeurs Généraux", badge: state.users.filter((u) => u.role === "DG").length, icon: "shield" },
        { id: "services", label: "Services (Audit)", badge: scopeList(state.services).length, icon: "layers" },
        { id: "staff", label: "Personnel (Audit)", badge: scopeList(state.staff).length, icon: "doctor" },
      ];
    }

    if (user.role === "DG") {
      return [
        { id: "dashboard", label: "Tableau de bord DG", badge: null, icon: "grid" },
        { id: "services", label: "Services hospitaliers", badge: scopeList(state.services).length, icon: "layers" },
        { id: "staff", label: "Personnel & Responsables", badge: scopeList(state.staff).length, icon: "doctor" },
        { id: "patients", label: "Patients", badge: scopeList(state.patients).length, icon: "users" },
        { id: "appointments", label: "Rendez-vous", badge: scopeList(state.appointments).length, icon: "calendar" },
        { id: "beds", label: "Lits & Chambres", badge: scopeList(state.beds).length, icon: "bed" },
      ];
    }

    // SERVICE_HEAD
    return [
      { id: "dashboard", label: "Tableau de bord Service", badge: null, icon: "grid" },
      { id: "staff", label: "Équipe du service", badge: scopeList(state.staff).length, icon: "doctor" },
      { id: "patients", label: "Patients du service", badge: scopeList(state.patients).length, icon: "users" },
      { id: "appointments", label: "Rendez-vous", badge: scopeList(state.appointments).length, icon: "calendar" },
      { id: "beds", label: "Lits du service", badge: scopeList(state.beds).length, icon: "bed" },
    ];
  }

  function iconSvg(name) {
    const paths = {
      grid: `<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>`,
      hospital: `<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M12 7v4M10 9h4"/>`,
      shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`,
      layers: `<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>`,
      doctor: `<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M4 21v-1a6 6 0 0 1 12 0v1"/><path d="M19 8v6M16 11h6" stroke-linecap="round"/>`,
      users: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>`,
      calendar: `<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>`,
      bed: `<path d="M2 18v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8M2 14h20M6 10V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3"/>`,
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${paths[name] || paths.grid}</svg>`;
  }

  function renderSidebarAndHeader(user) {
    const hospital = user.hospitalId ? getHospitalById(user.hospitalId) : null;
    const service = user.serviceId ? getServiceById(user.serviceId) : null;

    sidebarTenantLabel.textContent = hospital ? hospital.name : "Plateforme Multi-Hôpitaux";
    sessionUserName.textContent = user.name;
    sessionUserEmail.textContent = user.email;
    sessionRoleBadge.textContent = ROLE_LABELS[user.role];
    sessionRoleBadge.className = `badge ${ROLE_BADGES[user.role]}`;

    if (user.role === "SUPER_ADMIN") {
      superadminTenantSwitcher.hidden = false;
      globalHospitalFilter.innerHTML =
        `<option value="all">Toutes les sociétés (${state.hospitals.length})</option>` +
        state.hospitals
          .map((h) => `<option value="${escapeHtml(h.id)}">${escapeHtml(h.name)} (${escapeHtml(h.city)})</option>`)
          .join("");
      if (superAdminHospitalFilter !== "all" && !getHospitalById(superAdminHospitalFilter)) {
        superAdminHospitalFilter = "all";
      }
      globalHospitalFilter.value = superAdminHospitalFilter;
    } else {
      superadminTenantSwitcher.hidden = true;
    }

    const menuItems = getMenuItemsForUser(user);
    if (!menuItems.some((m) => m.id === currentView)) {
      currentView = "dashboard";
    }

    navMenu.innerHTML = menuItems
      .map(
        (item) => `
        <button class="nav-item ${currentView === item.id ? "active" : ""}" data-view="${item.id}">
          ${iconSvg(item.icon)}
          <span>${escapeHtml(item.label)}</span>
          ${item.badge !== null ? `<span class="nav-badge">${item.badge}</span>` : ""}
        </button>
      `
      )
      .join("");

    // Page title & topbar quick actions
    const titles = {
      dashboard: {
        title:
          user.role === "SUPER_ADMIN"
            ? "Tableau de bord Plateforme SaaS"
            : user.role === "DG"
            ? `Direction Générale — ${hospital ? hospital.name : ""}`
            : `Service — ${service ? service.name : ""}`,
        subtitle:
          user.role === "SUPER_ADMIN"
            ? "Supervision globale des sociétés hospitalières et de leurs Directeurs Généraux"
            : user.role === "DG"
            ? "Pilotage des services, des responsables et de l'activité hospitalière"
            : `${hospital ? hospital.name : ""} · Gestion opérationnelle du service`,
      },
      hospitals: {
        title: "Hôpitaux (Sociétés)",
        subtitle: "Création des établissements, plans SaaS et nomination des Directeurs Généraux",
      },
      directors: {
        title: "Comptes Directeurs Généraux (DG)",
        subtitle: "Gestion des accès et affectations des DG par société",
      },
      services: {
        title: "Services hospitaliers",
        subtitle:
          user.role === "DG"
            ? "Créez et organisez les services médicaux et nommez leurs responsables"
            : "Vue consolidée des services par établissement",
      },
      staff: {
        title: user.role === "SERVICE_HEAD" ? "Équipe du service" : "Personnel & Responsables de services",
        subtitle:
          user.role === "DG"
            ? "Création des responsables de service et des équipes médicales"
            : "Annuaire du personnel médical et soignant",
      },
      patients: {
        title: "Dossiers Patients",
        subtitle: "Suivi des admissions, urgences et hospitalisations",
      },
      appointments: {
        title: "Rendez-vous & Consultations",
        subtitle: "Planification médicale par service et médecin",
      },
      beds: {
        title: "Lits & Chambres",
        subtitle: "État des lits et attribution aux patients",
      },
    };

    const meta = titles[currentView] || titles.dashboard;
    pageTitle.textContent = meta.title;
    pageSubtitle.textContent = meta.subtitle;

    if (user.role === "SUPER_ADMIN") {
      topbarActions.innerHTML = `
        <button class="btn btn-secondary btn-sm" id="top-new-dg">+ Compte DG</button>
        <button class="btn btn-primary btn-sm" id="top-new-hospital">+ Nouvel hôpital</button>
      `;
      document.getElementById("top-new-dg").addEventListener("click", () => openDirectorForm());
      document.getElementById("top-new-hospital").addEventListener("click", () => openHospitalForm());
    } else if (user.role === "DG") {
      topbarActions.innerHTML = `
        <button class="btn btn-secondary btn-sm" id="top-new-service">+ Service</button>
        <button class="btn btn-primary btn-sm" id="top-new-staff">+ Personnel / Resp.</button>
      `;
      document.getElementById("top-new-service").addEventListener("click", () => openServiceForm());
      document.getElementById("top-new-staff").addEventListener("click", () => openStaffForm());
    } else {
      topbarActions.innerHTML = `
        <button class="btn btn-secondary btn-sm" id="top-new-patient">+ Patient</button>
        <button class="btn btn-primary btn-sm" id="top-new-appt">+ Rendez-vous</button>
      `;
      document.getElementById("top-new-patient").addEventListener("click", () => openPatientForm());
      document.getElementById("top-new-appt").addEventListener("click", () => openAppointmentForm());
    }

    // Show/hide action buttons per role inside views
    document.getElementById("add-service-btn").hidden = !canManageServicesAndStaff();
    document.getElementById("add-staff-btn").hidden = !canManageServicesAndStaff();
  }

  function syncViewVisibility() {
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${currentView}`);
    });
  }

  // Dashboard Renderer (Adapts to Role)
  function renderDashboard(user) {
    const kpisEl = document.getElementById("dashboard-kpis");
    const panelsEl = document.getElementById("dashboard-panels");
    const bottomCard = document.getElementById("dashboard-bottom-card");

    if (user.role === "SUPER_ADMIN") {
      const activeHospitals = state.hospitals.filter((h) => h.status !== "Suspendu");
      const mrr = activeHospitals.reduce((sum, h) => sum + (Number(h.monthlyFee) || 0), 0);
      const dgUsers = state.users.filter((u) => u.role === "DG");
      const scopedServices = scopeList(state.services);
      const scopedStaff = scopeList(state.staff);
      const scopedPatients = scopeList(state.patients);

      kpisEl.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-top"><span>Sociétés (Hôpitaux)</span><span class="badge badge-purple">Multi-tenant</span></div>
          <div class="kpi-value">${state.hospitals.length}</div>
          <div class="kpi-meta">${activeHospitals.length} actif(s) · ${state.hospitals.length - activeHospitals.length} suspendu(s)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span>Directeurs Généraux</span><span class="badge badge-info">Comptes DG</span></div>
          <div class="kpi-value">${dgUsers.length}</div>
          <div class="kpi-meta">${dgUsers.filter((d) => d.active).length} compte(s) actif(s)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span>Services &amp; Équipes</span><span class="badge badge-success">Opérations</span></div>
          <div class="kpi-value">${scopedServices.length}</div>
          <div class="kpi-meta">${scopedStaff.length} membre(s) du personnel</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span>Revenu mensuel (MRR)</span><span class="badge badge-success">SaaS</span></div>
          <div class="kpi-value">${formatCurrencyEUR(mrr)}</div>
          <div class="kpi-meta">${scopedPatients.length} patient(s) suivis au total</div>
        </div>
      `;

      panelsEl.innerHTML = `
        <article class="card">
          <div class="card-header">
            <h2>Sociétés hospitalières &amp; DG assignés</h2>
            <button class="btn-link" data-goto="hospitals">Gérer les sociétés</button>
          </div>
          <div class="compact-list">
            ${state.hospitals
              .map((h) => {
                const dg = getDgForHospital(h.id);
                const srvCount = state.services.filter((s) => s.hospitalId === h.id).length;
                return `
                  <div class="compact-item">
                    <div>
                      <strong>${escapeHtml(h.name)} (${escapeHtml(h.city)})</strong>
                      <small>DG : ${escapeHtml(dg ? dg.name : "Aucun DG assigné")} · ${srvCount} service(s) · ${escapeHtml(h.plan)}</small>
                    </div>
                    <span class="badge ${badgeClassForStatus(h.status)}">${escapeHtml(h.status)}</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </article>
        <article class="card">
          <div class="card-header">
            <h2>Répartition par établissement</h2>
            <button class="btn-link" data-goto="services">Voir les services</button>
          </div>
          <div class="occupancy-list">
            ${state.hospitals
              .map((h) => {
                const bedsCap = state.services
                  .filter((s) => s.hospitalId === h.id)
                  .reduce((sum, s) => sum + (Number(s.bedsCapacity) || 0), 0);
                const ratio = h.totalBeds ? Math.min(100, Math.round((bedsCap / h.totalBeds) * 100)) : 0;
                return `
                  <div>
                    <div class="occupancy-item-head">
                      <strong>${escapeHtml(h.name)}</strong>
                      <span>${bedsCap} lits structurés / ${h.totalBeds} agréés</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${ratio}%"></div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </article>
      `;

      bottomCard.innerHTML = `
        <div class="card-header">
          <h2>Derniers Directeurs Généraux (DG) et responsables</h2>
          <button class="btn-link" data-goto="directors">Gérer les DG</button>
        </div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Rôle</th>
                <th>E-mail</th>
                <th>Société (Hôpital)</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              ${state.users
                .filter((u) => u.role !== "SUPER_ADMIN")
                .map((u) => {
                  const h = getHospitalById(u.hospitalId);
                  return `
                    <tr>
                      <td><strong>${escapeHtml(u.name)}</strong></td>
                      <td><span class="badge ${ROLE_BADGES[u.role]}">${ROLE_LABELS[u.role]}</span></td>
                      <td>${escapeHtml(u.email)}</td>
                      <td>${escapeHtml(h ? h.name : "—")}</td>
                      <td><span class="badge ${u.active ? "badge-success" : "badge-danger"}">${u.active ? "Actif" : "Inactif"}</span></td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    // Dashboard for DG or SERVICE_HEAD
    const services = scopeList(state.services);
    const staff = scopeList(state.staff);
    const patients = scopeList(state.patients);
    const appointments = scopeList(state.appointments);
    const beds = scopeList(state.beds);

    const headsCount = staff.filter((s) => s.isServiceHead).length;
    const freeBeds = beds.filter((b) => b.status === "Disponible").length;
    const urgentPatients = patients.filter((p) => p.status === "Urgence").length;

    kpisEl.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span>${user.role === "DG" ? "Services créés" : "Mon service"}</span><span class="badge badge-info">Organisation</span></div>
        <div class="kpi-value">${services.length}</div>
        <div class="kpi-meta">${headsCount} responsable(s) de service</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Personnel médical</span><span class="badge badge-success">Équipes</span></div>
        <div class="kpi-value">${staff.length}</div>
        <div class="kpi-meta">${staff.filter((s) => s.availability !== "Repos").length} en activité</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Patients suivis</span><span class="badge ${urgentPatients > 0 ? "badge-danger" : "badge-success"}">${urgentPatients} urgence(s)</span></div>
        <div class="kpi-value">${patients.length}</div>
        <div class="kpi-meta">${appointments.filter((a) => a.status === "Planifié" || a.status === "En cours").length} rendez-vous à venir</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Lits répertoriés</span><span class="badge badge-success">${freeBeds} libre(s)</span></div>
        <div class="kpi-value">${beds.length}</div>
        <div class="kpi-meta">${beds.filter((b) => b.status === "Occupé").length} occupé(s)</div>
      </div>
    `;

    panelsEl.innerHTML = `
      <article class="card">
        <div class="card-header">
          <h2>Services &amp; Responsables assignés</h2>
          ${user.role === "DG" ? `<button class="btn-link" data-goto="services">Gérer les services</button>` : ""}
        </div>
        <div class="compact-list">
          ${
            services.length === 0
              ? `<div class="empty-state">Aucun service créé. Commencez par créer un service.</div>`
              : services
                  .map((srv) => {
                    const head = getStaffById(srv.headStaffId);
                    return `
                      <div class="compact-item">
                        <div>
                          <strong>${escapeHtml(srv.name)} (${escapeHtml(srv.code)})</strong>
                          <small>Responsable : ${escapeHtml(head ? head.name : "Non désigné")} · ${srv.bedsCapacity} lits</small>
                        </div>
                        <span class="badge ${badgeClassForStatus(srv.status)}">${escapeHtml(srv.status)}</span>
                      </div>
                    `;
                  })
                  .join("")
          }
        </div>
      </article>
      <article class="card">
        <div class="card-header">
          <h2>Prochains rendez-vous</h2>
          <button class="btn-link" data-goto="appointments">Voir tout</button>
        </div>
        <div class="compact-list">
          ${
            appointments.length === 0
              ? `<div class="empty-state">Aucun rendez-vous programmé.</div>`
              : appointments
                  .filter((a) => a.status === "Planifié" || a.status === "En cours")
                  .slice(0, 4)
                  .map((a) => {
                    const p = getPatientById(a.patientId);
                    const d = getStaffById(a.doctorId);
                    return `
                      <div class="compact-item">
                        <div>
                          <strong>${escapeHtml(p ? p.name : "Patient")}</strong>
                          <small>${formatDateFR(a.date)} à ${escapeHtml(a.time)} · ${escapeHtml(d ? d.name : "Médecin")}</small>
                        </div>
                        <span class="badge ${badgeClassForStatus(a.status)}">${escapeHtml(a.status)}</span>
                      </div>
                    `;
                  })
                  .join("") || `<div class="empty-state">Aucun rendez-vous en cours ou planifié.</div>`
          }
        </div>
      </article>
    `;

    bottomCard.innerHTML = `
      <div class="card-header">
        <h2>Patients récents</h2>
        <button class="btn-link" data-goto="patients">Tous les dossiers</button>
      </div>
      ${
        patients.length === 0
          ? `<div class="empty-state">Aucun patient enregistré.</div>`
          : `<div class="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Dossier</th>
                    <th>Patient</th>
                    <th>Service</th>
                    <th>Médecin</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  ${patients
                    .slice(0, 5)
                    .map((p) => {
                      const srv = getServiceById(p.serviceId);
                      const doc = getStaffById(p.doctorId);
                      return `
                        <tr>
                          <td><strong>${escapeHtml(p.dossier)}</strong></td>
                          <td>${escapeHtml(p.name)} (${p.age} ans)</td>
                          <td>${escapeHtml(srv ? srv.name : "—")}</td>
                          <td>${escapeHtml(doc ? doc.name : "—")}</td>
                          <td><span class="badge ${badgeClassForStatus(p.status)}">${escapeHtml(p.status)}</span></td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>`
      }
    `;
  }

  // Render Hospitals (Super Admin)
  function renderHospitals() {
    const query = document.getElementById("search-hospitals").value.trim().toLowerCase();
    const statusFilter = document.getElementById("filter-hospital-status").value;

    let list = state.hospitals;
    if (statusFilter !== "all") {
      list = list.filter((h) => h.status === statusFilter);
    }
    if (query) {
      list = list.filter((h) => {
        const dg = getDgForHospital(h.id);
        return (
          h.name.toLowerCase().includes(query) ||
          h.city.toLowerCase().includes(query) ||
          h.finess.toLowerCase().includes(query) ||
          (dg && dg.name.toLowerCase().includes(query))
        );
      });
    }

    const container = document.getElementById("hospitals-grid");
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state" style="grid-column:1 / -1">Aucune société hospitalière trouvée.</div>`;
      return;
    }

    container.innerHTML = list
      .map((h) => {
        const dg = getDgForHospital(h.id);
        const srvCount = state.services.filter((s) => s.hospitalId === h.id).length;
        const staffCount = state.staff.filter((s) => s.hospitalId === h.id).length;
        const patientCount = state.patients.filter((p) => p.hospitalId === h.id).length;

        return `
          <article class="entity-card">
            <div class="entity-head">
              <div>
                <h3 class="entity-title">${escapeHtml(h.name)}</h3>
                <p class="entity-sub">${escapeHtml(h.city)} · FINESS ${escapeHtml(h.finess)}</p>
              </div>
              <span class="badge ${badgeClassForStatus(h.status)}">${escapeHtml(h.status)}</span>
            </div>
            <div class="entity-meta">
              <div><span>Directeur Général (DG)</span><strong>${escapeHtml(dg ? dg.name : "Non assigné")}</strong></div>
              <div><span>Abonnement SaaS</span><strong>${escapeHtml(h.plan)} (${formatCurrencyEUR(h.monthlyFee)}/mois)</strong></div>
              <div><span>Services / Personnel</span><strong>${srvCount} services · ${staffCount} agents</strong></div>
              <div><span>Capacité / Patients</span><strong>${h.totalBeds} lits · ${patientCount} patients</strong></div>
            </div>
            <div style="font-size:0.81rem;color:var(--text-muted)">
              ${escapeHtml(h.address)} · Tél : ${escapeHtml(h.phone)}
            </div>
            <div class="entity-actions">
              <button class="btn btn-secondary btn-xs" data-action="inspect-hospital" data-id="${escapeHtml(h.id)}">Auditer</button>
              <button class="btn btn-secondary btn-xs" data-action="edit-hospital" data-id="${escapeHtml(h.id)}">Modifier</button>
              <button class="btn btn-danger btn-xs" data-action="delete-hospital" data-id="${escapeHtml(h.id)}">Supprimer</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render Directors (Super Admin)
  function renderDirectors() {
    const query = document.getElementById("search-directors").value.trim().toLowerCase();
    let list = state.users.filter((u) => u.role === "DG");
    if (query) {
      list = list.filter((u) => {
        const h = getHospitalById(u.hospitalId);
        return (
          u.name.toLowerCase().includes(query) ||
          u.email.toLowerCase().includes(query) ||
          (h && h.name.toLowerCase().includes(query))
        );
      });
    }

    const container = document.getElementById("directors-table-container");
    if (list.length === 0) {
      container.innerHTML = `<div class="empty-state">Aucun Directeur Général trouvé.</div>`;
      return;
    }

    container.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Directeur Général</th>
            <th>Identifiant (E-mail)</th>
            <th>Mot de passe</th>
            <th>Société (Hôpital)</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map((dg) => {
              const h = getHospitalById(dg.hospitalId);
              return `
                <tr>
                  <td>
                    <strong>${escapeHtml(dg.name)}</strong><br/>
                    <small style="color:var(--text-muted)">${escapeHtml(dg.phone || "—")}</small>
                  </td>
                  <td>${escapeHtml(dg.email)}</td>
                  <td><code>${escapeHtml(dg.password)}</code></td>
                  <td>${escapeHtml(h ? `${h.name} (${h.city})` : "Non rattaché")}</td>
                  <td><span class="badge ${dg.active ? "badge-success" : "badge-danger"}">${dg.active ? "Actif" : "Désactivé"}</span></td>
                  <td>
                    <div class="actions-cell">
                      <button class="btn btn-secondary btn-xs" data-action="edit-director" data-id="${escapeHtml(dg.id)}">Modifier</button>
                      <button class="btn btn-secondary btn-xs" data-action="toggle-director" data-id="${escapeHtml(dg.id)}">
                        ${dg.active ? "Désactiver" : "Activer"}
                      </button>
                      <button class="btn btn-danger btn-xs" data-action="delete-director" data-id="${escapeHtml(dg.id)}">Suppr.</button>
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

  // Render Services
  function renderServices() {
    const query = document.getElementById("search-services").value.trim().toLowerCase();
    const statusFilter = document.getElementById("filter-service-status").value;

    let list = scopeList(state.services);
    if (statusFilter !== "all") {
      list = list.filter((s) => s.status === statusFilter);
    }
    if (query) {
      list = list.filter((s) => {
        const head = getStaffById(s.headStaffId);
        return (
          s.name.toLowerCase().includes(query) ||
          s.code.toLowerCase().includes(query) ||
          s.building.toLowerCase().includes(query) ||
          (head && head.name.toLowerCase().includes(query))
        );
      });
    }

    const container = document.getElementById("services-grid");
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state" style="grid-column:1 / -1">Aucun service trouvé.</div>`;
      return;
    }

    const editable = canManageServicesAndStaff();
    container.innerHTML = list
      .map((srv) => {
        const hospital = getHospitalById(srv.hospitalId);
        const head = getStaffById(srv.headStaffId);
        const staffCount = state.staff.filter((st) => st.serviceId === srv.id).length;
        const patientCount = state.patients.filter((p) => p.serviceId === srv.id).length;

        return `
          <article class="entity-card">
            <div class="entity-head">
              <div>
                <h3 class="entity-title">${escapeHtml(srv.name)}</h3>
                <p class="entity-sub">${escapeHtml(srv.code)} · ${escapeHtml(hospital ? hospital.name : "")}</p>
              </div>
              <span class="badge ${badgeClassForStatus(srv.status)}">${escapeHtml(srv.status)}</span>
            </div>
            <div class="entity-meta">
              <div><span>Responsable du service</span><strong>${escapeHtml(head ? head.name : "À désigner")}</strong></div>
              <div><span>Localisation</span><strong>${escapeHtml(srv.building)}</strong></div>
              <div><span>Équipe rattachée</span><strong>${staffCount} membre(s)</strong></div>
              <div><span>Capacité / Patients</span><strong>${srv.bedsCapacity} lits · ${patientCount} suivis</strong></div>
            </div>
            <p style="margin:0;font-size:0.83rem;color:var(--text-muted)">${escapeHtml(srv.description || "Aucune description.")}</p>
            ${
              editable
                ? `<div class="entity-actions">
                    <button class="btn btn-secondary btn-xs" data-action="edit-service" data-id="${escapeHtml(srv.id)}">Modifier</button>
                    <button class="btn btn-danger btn-xs" data-action="delete-service" data-id="${escapeHtml(srv.id)}">Supprimer</button>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  // Render Staff
  function renderStaff() {
    const query = document.getElementById("search-staff").value.trim().toLowerCase();
    const serviceFilter = document.getElementById("filter-staff-service").value;
    const roleFilter = document.getElementById("filter-staff-role").value;

    let list = scopeList(state.staff);
    if (serviceFilter !== "all") {
      list = list.filter((s) => s.serviceId === serviceFilter);
    }
    if (roleFilter !== "all") {
      list = list.filter((s) => s.role === roleFilter);
    }
    if (query) {
      list = list.filter((s) => {
        const srv = getServiceById(s.serviceId);
        return (
          s.name.toLowerCase().includes(query) ||
          s.role.toLowerCase().includes(query) ||
          s.specialty.toLowerCase().includes(query) ||
          (srv && srv.name.toLowerCase().includes(query))
        );
      });
    }

    const container = document.getElementById("staff-grid");
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state" style="grid-column:1 / -1">Aucun personnel trouvé.</div>`;
      return;
    }

    const editable = canManageServicesAndStaff();
    container.innerHTML = list
      .map((s) => {
        const hospital = getHospitalById(s.hospitalId);
        const srv = getServiceById(s.serviceId);
        const hasAccount = Boolean(s.userId && state.users.find((u) => u.id === s.userId && u.active));

        return `
          <article class="entity-card">
            <div class="entity-head">
              <div>
                <h3 class="entity-title">${escapeHtml(s.name)}</h3>
                <p class="entity-sub">${escapeHtml(s.role)} · ${escapeHtml(s.specialty)}</p>
              </div>
              <span class="badge ${badgeClassForStatus(s.availability)}">${escapeHtml(s.availability)}</span>
            </div>
            <div class="chips">
              ${s.isServiceHead ? `<span class="badge badge-purple">Chef / Responsable de service</span>` : ""}
              ${hasAccount ? `<span class="badge badge-info">Accès SaaS actif</span>` : ""}
            </div>
            <div class="entity-meta">
              <div><span>Service</span><strong>${escapeHtml(srv ? srv.name : "Non rattaché")}</strong></div>
              <div><span>Établissement</span><strong>${escapeHtml(hospital ? hospital.name : "—")}</strong></div>
              <div><span>Téléphone</span><strong>${escapeHtml(s.phone)}</strong></div>
              <div><span>E-mail</span><strong>${escapeHtml(s.email || "—")}</strong></div>
            </div>
            ${
              editable
                ? `<div class="entity-actions">
                    <button class="btn btn-secondary btn-xs" data-action="edit-staff" data-id="${escapeHtml(s.id)}">Modifier</button>
                    <button class="btn btn-danger btn-xs" data-action="delete-staff" data-id="${escapeHtml(s.id)}">Supprimer</button>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  // Render Patients
  function renderPatients() {
    const query = document.getElementById("search-patients").value.trim().toLowerCase();
    const statusFilter = document.getElementById("filter-patient-status").value;
    const serviceFilter = document.getElementById("filter-patient-service").value;

    let list = scopeList(state.patients);
    if (statusFilter !== "all") {
      list = list.filter((p) => p.status === statusFilter);
    }
    if (serviceFilter !== "all") {
      list = list.filter((p) => p.serviceId === serviceFilter);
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
            <th>Service &amp; Médecin</th>
            <th>Admission</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map((p) => {
              const srv = getServiceById(p.serviceId);
              const doc = getStaffById(p.doctorId);
              return `
                <tr>
                  <td><strong>${escapeHtml(p.dossier)}</strong></td>
                  <td>
                    <div><strong>${escapeHtml(p.name)}</strong></div>
                    <small style="color:var(--text-muted)">${p.age} ans · ${escapeHtml(p.bloodGroup)}</small>
                  </td>
                  <td>
                    <div>${escapeHtml(srv ? srv.name : "—")}</div>
                    <small style="color:var(--text-muted)">${escapeHtml(doc ? doc.name : "Non assigné")}</small>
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

  // Render Appointments
  function renderAppointments() {
    const query = document.getElementById("search-appointments").value.trim().toLowerCase();
    const statusFilter = document.getElementById("filter-appointment-status").value;

    let list = scopeList(state.appointments);
    if (statusFilter !== "all") {
      list = list.filter((a) => a.status === statusFilter);
    }
    if (query) {
      list = list.filter((a) => {
        const p = getPatientById(a.patientId);
        const d = getStaffById(a.doctorId);
        return (
          (p && p.name.toLowerCase().includes(query)) ||
          (d && d.name.toLowerCase().includes(query)) ||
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
            <th>Médecin &amp; Service</th>
            <th>Motif</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map((a) => {
              const p = getPatientById(a.patientId);
              const d = getStaffById(a.doctorId);
              const srv = getServiceById(a.serviceId);
              return `
                <tr>
                  <td><strong>${formatDateFR(a.date)}</strong><br/><small style="color:var(--text-muted)">${escapeHtml(a.time)}</small></td>
                  <td>${escapeHtml(p ? p.name : "Patient supprimé")}</td>
                  <td>
                    <div>${escapeHtml(d ? d.name : "Non assigné")}</div>
                    <small style="color:var(--text-muted)">${escapeHtml(srv ? srv.name : "")}</small>
                  </td>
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

  // Render Beds
  function renderBeds() {
    const statusFilter = document.getElementById("filter-bed-status").value;
    let list = scopeList(state.beds);
    if (statusFilter !== "all") {
      list = list.filter((b) => b.status === statusFilter);
    }

    const container = document.getElementById("beds-grid");
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state" style="grid-column:1 / -1">Aucun lit enregistré pour cette sélection.</div>`;
      return;
    }

    container.innerHTML = list
      .map((b) => {
        const srv = getServiceById(b.serviceId);
        const patient = b.patientId ? getPatientById(b.patientId) : null;
        return `
          <article class="bed-card status-${escapeHtml(b.status)}">
            <div class="entity-head">
              <div>
                <h3 class="entity-title">${escapeHtml(b.code)}</h3>
                <p class="entity-sub">${escapeHtml(srv ? srv.name : "Service non précisé")}</p>
              </div>
              <span class="badge ${badgeClassForStatus(b.status)}">${escapeHtml(b.status)}</span>
            </div>
            <div style="font-size:0.84rem;color:var(--text-muted)">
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

  function syncServiceFilterDropdowns() {
    const services = scopeList(state.services);
    ["filter-staff-service", "filter-patient-service"].forEach((elId) => {
      const select = document.getElementById(elId);
      const prev = select.value;
      select.innerHTML =
        `<option value="all">Tous les services</option>` +
        services
          .map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`)
          .join("");
      select.value = services.some((s) => s.id === prev) ? prev : "all";
    });
  }

  function renderApp() {
    const user = getCurrentUser();
    if (!user) return;
    renderSidebarAndHeader(user);
    syncViewVisibility();
    syncServiceFilterDropdowns();
    renderDashboard(user);
    if (user.role === "SUPER_ADMIN") {
      renderHospitals();
      renderDirectors();
    }
    renderServices();
    renderStaff();
    renderPatients();
    renderAppointments();
    renderBeds();
  }

  function renderAuthOrApp() {
    updateDbStatusUI();
    const user = getCurrentUser();
    if (!user) {
      authScreen.hidden = false;
      appShell.hidden = true;
      loginError.hidden = true;
      renderQuickAccounts();
      return;
    }
    authScreen.hidden = true;
    appShell.hidden = false;
    renderApp();
  }

  function openDatabaseModal() {
    const connected = isDbConnected();
    openModal(
      "Connexion Base de Données (Supabase PostgreSQL)",
      `
      <div class="alert-info" style="margin-bottom:14px">
        ${
          connected
            ? "Votre application est actuellement connectée à une base de données distante <strong>Supabase (PostgreSQL)</strong>."
            : "Actuellement, l'application utilise le <strong>stockage local du navigateur</strong>. Connectez un projet gratuit <strong>Supabase</strong> pour partager vos données en temps réel entre tous vos appareils."
        }
      </div>

      <form id="db-config-form" class="form-grid">
        <div class="form-group full">
          <label for="db-url">URL du projet Supabase</label>
          <input id="db-url" type="url" required value="${escapeHtml(dbConfig ? dbConfig.url : "")}" placeholder="https://votre-projet.supabase.co" />
        </div>
        <div class="form-group full">
          <label for="db-key">Clé publique API (anon / publishable key)</label>
          <input id="db-key" required value="${escapeHtml(dbConfig ? dbConfig.anonKey : "")}" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..." />
        </div>
        <div id="db-form-error" class="alert-error full" hidden></div>
        <div class="form-actions">
          ${connected ? `<button type="button" id="db-disconnect-btn" class="btn btn-danger">Déconnecter</button>` : ""}
          <button type="submit" class="btn btn-primary">${connected ? "Tester & Mettre à jour" : "Tester & Connecter"}</button>
        </div>
      </form>

      ${
        connected
          ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--border)">
              <button type="button" id="db-pull-btn" class="btn btn-secondary btn-sm">Charger depuis Supabase</button>
              <button type="button" id="db-push-btn" class="btn btn-secondary btn-sm">Envoyer les données locales vers Supabase</button>
            </div>`
          : ""
      }

      <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
        <strong style="display:block;font-size:0.86rem;margin-bottom:6px">Étapes rapides (1 minute sur supabase.com) :</strong>
        <ol style="margin:0 0 10px 18px;padding:0;font-size:0.82rem;color:var(--text-muted)">
          <li>Créez un projet gratuit sur <strong>supabase.com</strong>.</li>
          <li>Dans <strong>SQL Editor</strong>, exécutez le fichier <code>schema.sql</code> du projet pour créer les 7 tables (<code>hospitals</code>, <code>users</code>, <code>services</code>, <code>staff</code>, <code>patients</code>, <code>appointments</code>, <code>beds</code>).</li>
          <li>Dans <strong>Project Settings &gt; API</strong>, copiez l'URL et la clé <code>anon public</code> ci-dessus.</li>
        </ol>
      </div>
      `
    );

    const errBox = document.getElementById("db-form-error");
    document.getElementById("db-config-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      errBox.hidden = true;
      const candidate = {
        provider: "supabase",
        url: document.getElementById("db-url").value.trim().replace(/\/+$/, ""),
        anonKey: document.getElementById("db-key").value.trim(),
      };
      try {
        await supabaseRequest(candidate, "hospitals?select=id&limit=1");
        saveDbConfig(candidate);
        const pullRes = await pullFromSupabase(candidate, true);
        if (pullRes.ok && pullRes.totalRows === 0) {
          await pushAllToSupabase(candidate);
        } else {
          renderAuthOrApp();
        }
        closeModal();
        showToast("Base Supabase connectée avec succès !");
      } catch (err) {
        errBox.textContent = `Connexion refusée : ${err.message}. Vérifiez l'URL, la clé API et que schema.sql a bien été exécuté.`;
        errBox.hidden = false;
      }
    });

    const disconnectBtn = document.getElementById("db-disconnect-btn");
    if (disconnectBtn) {
      disconnectBtn.addEventListener("click", () => {
        saveDbConfig(null);
        closeModal();
        showToast("Retour au stockage local du navigateur.");
      });
    }

    const pullBtn = document.getElementById("db-pull-btn");
    if (pullBtn) {
      pullBtn.addEventListener("click", async () => {
        await pullFromSupabase(dbConfig, false);
        closeModal();
      });
    }

    const pushBtn = document.getElementById("db-push-btn");
    if (pushBtn) {
      pushBtn.addEventListener("click", async () => {
        await pushAllToSupabase(dbConfig);
        closeModal();
      });
    }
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

  // Option Helpers
  function hospitalOptionsHtml(selectedId) {
    return state.hospitals
      .map(
        (h) =>
          `<option value="${escapeHtml(h.id)}" ${h.id === selectedId ? "selected" : ""}>${escapeHtml(h.name)} (${escapeHtml(h.city)})</option>`
      )
      .join("");
  }

  function serviceOptionsHtml(hospitalId, selectedServiceId, allowEmpty = false) {
    const list = state.services.filter((s) => s.hospitalId === hospitalId);
    const empty = allowEmpty ? `<option value="">— Aucun service —</option>` : "";
    return (
      empty +
      list
        .map(
          (s) =>
            `<option value="${escapeHtml(s.id)}" ${s.id === selectedServiceId ? "selected" : ""}>${escapeHtml(s.name)} (${escapeHtml(s.code)})</option>`
        )
        .join("")
    );
  }

  function staffOptionsHtml(hospitalId, selectedStaffId, allowEmpty = true) {
    const list = state.staff.filter((s) => s.hospitalId === hospitalId);
    const empty = allowEmpty ? `<option value="">— Non assigné —</option>` : "";
    return (
      empty +
      list
        .map(
          (s) =>
            `<option value="${escapeHtml(s.id)}" ${s.id === selectedStaffId ? "selected" : ""}>${escapeHtml(s.name)} (${escapeHtml(s.role)})</option>`
        )
        .join("")
    );
  }

  function patientOptionsHtml(hospitalId, selectedPatientId, allowEmpty = false) {
    const list = state.patients.filter((p) => p.hospitalId === hospitalId);
    const empty = allowEmpty ? `<option value="">— Aucun patient —</option>` : "";
    return (
      empty +
      list
        .map(
          (p) =>
            `<option value="${escapeHtml(p.id)}" ${p.id === selectedPatientId ? "selected" : ""}>${escapeHtml(p.name)} (${escapeHtml(p.dossier)})</option>`
        )
        .join("")
    );
  }

  // Form 1: Super Admin creates/edits Hospital (Société) + DG
  function openHospitalForm(hospitalId = null) {
    if (!canManageHospitals()) return;
    const existing = hospitalId ? getHospitalById(hospitalId) : null;
    const existingDg = existing ? getDgForHospital(existing.id) : null;

    openModal(
      existing ? "Modifier la société hospitalière" : "Créer un hôpital (Société) & son DG",
      `
      <form id="hospital-form" class="form-grid">
        <div class="form-group full">
          <label for="h-name">Raison sociale / Nom de l'hôpital</label>
          <input id="h-name" required value="${escapeHtml(existing ? existing.name : "")}" placeholder="Ex: CHU de Toulouse — Hôpital Purpan" />
        </div>
        <div class="form-group">
          <label for="h-finess">N° FINESS</label>
          <input id="h-finess" required value="${escapeHtml(existing ? existing.finess : "")}" placeholder="Ex: 310781406" />
        </div>
        <div class="form-group">
          <label for="h-siret">N° SIRET</label>
          <input id="h-siret" required value="${escapeHtml(existing ? existing.siret : "")}" placeholder="14 chiffres" />
        </div>
        <div class="form-group">
          <label for="h-city">Ville</label>
          <input id="h-city" required value="${escapeHtml(existing ? existing.city : "")}" placeholder="Ex: Toulouse" />
        </div>
        <div class="form-group">
          <label for="h-phone">Téléphone standard</label>
          <input id="h-phone" required value="${escapeHtml(existing ? existing.phone : "")}" placeholder="Ex: 05 61 77 22 33" />
        </div>
        <div class="form-group full">
          <label for="h-address">Adresse complète</label>
          <input id="h-address" required value="${escapeHtml(existing ? existing.address : "")}" placeholder="Rue, code postal, ville" />
        </div>
        <div class="form-group">
          <label for="h-plan">Plan SaaS</label>
          <select id="h-plan">
            ${["Essentiel", "Pro", "CHU / Entreprise"]
              .map((p) => `<option ${existing && existing.plan === p ? "selected" : ""}>${p}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="h-beds">Capacité agréée (lits)</label>
          <input id="h-beds" type="number" min="5" required value="${existing ? existing.totalBeds : 200}" />
        </div>
        <div class="form-group full">
          <label for="h-status">Statut de la société</label>
          <select id="h-status">
            ${["Actif", "Sous tension", "Suspendu"]
              .map((st) => `<option ${existing && existing.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>

        <div class="form-group full" style="border-top:1px solid var(--border);padding-top:12px;margin-top:4px">
          <strong style="font-size:0.93rem">Compte du Directeur Général (DG)</strong>
          <small style="color:var(--text-muted)">Ce DG pourra se connecter pour créer les services et nommer les responsables.</small>
        </div>
        <div class="form-group">
          <label for="dg-name">Nom complet du DG</label>
          <input id="dg-name" required value="${escapeHtml(existingDg ? existingDg.name : "")}" placeholder="Ex: Dr. Éric Valmont" />
        </div>
        <div class="form-group">
          <label for="dg-phone">Téléphone du DG</label>
          <input id="dg-phone" value="${escapeHtml(existingDg ? existingDg.phone : "")}" placeholder="06..." />
        </div>
        <div class="form-group">
          <label for="dg-email">E-mail de connexion du DG</label>
          <input id="dg-email" type="email" required value="${escapeHtml(existingDg ? existingDg.email : "")}" placeholder="dg@hopital.fr" />
        </div>
        <div class="form-group">
          <label for="dg-password">Mot de passe du DG</label>
          <input id="dg-password" required value="${escapeHtml(existingDg ? existingDg.password : "DgHopital2026!")}" />
        </div>
        <div id="hospital-form-error" class="alert-error full" hidden></div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer les modifications" : "Créer l'hôpital et le DG"}</button>
        </div>
      </form>
      `
    );

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("hospital-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const dgEmail = document.getElementById("dg-email").value.trim().toLowerCase();
      const duplicateEmail = state.users.find(
        (u) => u.email.toLowerCase() === dgEmail && (!existingDg || u.id !== existingDg.id)
      );
      const errBox = document.getElementById("hospital-form-error");
      if (duplicateEmail) {
        errBox.textContent = "Cette adresse e-mail est déjà utilisée par un autre compte.";
        errBox.hidden = false;
        return;
      }

      const plan = document.getElementById("h-plan").value;
      const hospitalObj = {
        id: existing ? existing.id : uid("h"),
        name: document.getElementById("h-name").value.trim(),
        finess: document.getElementById("h-finess").value.trim(),
        siret: document.getElementById("h-siret").value.trim(),
        city: document.getElementById("h-city").value.trim(),
        phone: document.getElementById("h-phone").value.trim(),
        address: document.getElementById("h-address").value.trim(),
        plan,
        monthlyFee: PLAN_FEES[plan] || 1290,
        totalBeds: Number(document.getElementById("h-beds").value) || 50,
        status: document.getElementById("h-status").value,
        createdAt: existing ? existing.createdAt : new Date().toISOString().slice(0, 10),
      };

      if (existing) {
        state.hospitals = state.hospitals.map((h) => (h.id === existing.id ? hospitalObj : h));
      } else {
        state.hospitals.push(hospitalObj);
      }

      const dgObj = {
        id: existingDg ? existingDg.id : uid("u_dg"),
        name: document.getElementById("dg-name").value.trim(),
        email: dgEmail,
        password: document.getElementById("dg-password").value,
        role: "DG",
        hospitalId: hospitalObj.id,
        serviceId: null,
        staffId: null,
        phone: document.getElementById("dg-phone").value.trim(),
        active: existingDg ? existingDg.active : true,
      };

      if (existingDg) {
        state.users = state.users.map((u) => (u.id === existingDg.id ? dgObj : u));
      } else {
        state.users.push(dgObj);
      }

      saveState();
      closeModal();
      renderApp();
      showToast(existing ? "Société et compte DG mis à jour." : "Société hospitalière et compte DG créés.");
    });
  }

  // Form 2: Director (DG) management by Super Admin
  function openDirectorForm(directorId = null) {
    if (!canManageHospitals()) return;
    if (state.hospitals.length === 0) {
      showToast("Créez d'abord un hôpital (société).");
      return;
    }
    const existing = directorId ? state.users.find((u) => u.id === directorId) : null;

    openModal(
      existing ? "Modifier le compte DG" : "Créer un Directeur Général (DG)",
      `
      <form id="director-form" class="form-grid">
        <div class="form-group">
          <label for="d-name">Nom complet</label>
          <input id="d-name" required value="${escapeHtml(existing ? existing.name : "")}" placeholder="Ex: Mme Claire Laurent" />
        </div>
        <div class="form-group">
          <label for="d-phone">Téléphone</label>
          <input id="d-phone" value="${escapeHtml(existing ? existing.phone : "")}" placeholder="06..." />
        </div>
        <div class="form-group full">
          <label for="d-hospital">Société (Hôpital) rattachée</label>
          <select id="d-hospital" required>${hospitalOptionsHtml(existing ? existing.hospitalId : state.hospitals[0].id)}</select>
        </div>
        <div class="form-group">
          <label for="d-email">E-mail de connexion</label>
          <input id="d-email" type="email" required value="${escapeHtml(existing ? existing.email : "")}" />
        </div>
        <div class="form-group">
          <label for="d-password">Mot de passe</label>
          <input id="d-password" required value="${escapeHtml(existing ? existing.password : "DgHopital2026!")}" />
        </div>
        <div class="form-group full">
          <label class="checkbox-row">
            <input id="d-active" type="checkbox" ${!existing || existing.active ? "checked" : ""} />
            Compte actif (autorisé à se connecter)
          </label>
        </div>
        <div id="director-form-error" class="alert-error full" hidden></div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer" : "Créer le compte DG"}</button>
        </div>
      </form>
      `
    );

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("director-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("d-email").value.trim().toLowerCase();
      const dup = state.users.find((u) => u.email.toLowerCase() === email && (!existing || u.id !== existing.id));
      const errBox = document.getElementById("director-form-error");
      if (dup) {
        errBox.textContent = "Cet e-mail existe déjà dans la plateforme.";
        errBox.hidden = false;
        return;
      }

      const payload = {
        id: existing ? existing.id : uid("u_dg"),
        name: document.getElementById("d-name").value.trim(),
        phone: document.getElementById("d-phone").value.trim(),
        hospitalId: document.getElementById("d-hospital").value,
        email,
        password: document.getElementById("d-password").value,
        role: "DG",
        serviceId: null,
        staffId: null,
        active: document.getElementById("d-active").checked,
      };
      if (existing) {
        state.users = state.users.map((u) => (u.id === existing.id ? payload : u));
        showToast("Compte DG mis à jour.");
      } else {
        state.users.push(payload);
        showToast("Compte DG créé.");
      }
      saveState();
      closeModal();
      renderApp();
    });
  }

  // Form 3: Services (DG)
  function openServiceForm(serviceId = null) {
    if (!canManageServicesAndStaff()) return;
    const user = getCurrentUser();
    const existing = serviceId ? getServiceById(serviceId) : null;
    const hospitalId = existing
      ? existing.hospitalId
      : user.role === "DG"
      ? user.hospitalId
      : getScopedHospitalId() || (state.hospitals[0] && state.hospitals[0].id);

    if (!hospitalId) {
      showToast("Sélectionnez d'abord un hôpital.");
      return;
    }

    openModal(
      existing ? "Modifier le service hospitalier" : "Créer un service hospitalier",
      `
      <form id="service-form" class="form-grid">
        <div class="form-group full">
          <label for="srv-name">Nom du service</label>
          <input id="srv-name" required value="${escapeHtml(existing ? existing.name : "")}" placeholder="Ex: Maternité & Gynécologie" />
        </div>
        <div class="form-group">
          <label for="srv-code">Code service</label>
          <input id="srv-code" required value="${escapeHtml(existing ? existing.code : "")}" placeholder="Ex: MAT-04" />
        </div>
        <div class="form-group">
          <label for="srv-building">Bâtiment / Étage</label>
          <input id="srv-building" required value="${escapeHtml(existing ? existing.building : "")}" placeholder="Ex: Pôle Femme-Enfant — 2e étage" />
        </div>
        <div class="form-group">
          <label for="srv-beds">Capacité en lits</label>
          <input id="srv-beds" type="number" min="1" required value="${existing ? existing.bedsCapacity : 25}" />
        </div>
        <div class="form-group">
          <label for="srv-status">Statut du service</label>
          <select id="srv-status">
            ${["Opérationnel", "Saturé", "Maintenance"]
              .map((st) => `<option ${existing && existing.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group full">
          <label for="srv-head">Responsable de service (Chef de service)</label>
          <select id="srv-head">${staffOptionsHtml(hospitalId, existing ? existing.headStaffId : "", true)}</select>
        </div>
        <div class="form-group full">
          <label for="srv-desc">Description médicale</label>
          <textarea id="srv-desc" placeholder="Activités et spécialités prises en charge...">${escapeHtml(existing ? existing.description : "")}</textarea>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer" : "Créer le service"}</button>
        </div>
      </form>
      `
    );

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("service-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const headStaffId = document.getElementById("srv-head").value || "";
      const payload = {
        id: existing ? existing.id : uid("srv"),
        hospitalId,
        name: document.getElementById("srv-name").value.trim(),
        code: document.getElementById("srv-code").value.trim(),
        building: document.getElementById("srv-building").value.trim(),
        bedsCapacity: Number(document.getElementById("srv-beds").value) || 10,
        status: document.getElementById("srv-status").value,
        headStaffId,
        description: document.getElementById("srv-desc").value.trim(),
      };

      if (existing) {
        state.services = state.services.map((s) => (s.id === existing.id ? payload : s));
        showToast("Service mis à jour.");
      } else {
        state.services.push(payload);
        showToast("Nouveau service créé.");
      }

      if (headStaffId) {
        state.staff = state.staff.map((st) =>
          st.id === headStaffId
            ? { ...st, serviceId: payload.id, isServiceHead: true, role: "Responsable de service" }
            : st
        );
      }

      saveState();
      closeModal();
      renderApp();
    });
  }

  // Form 4: Staff & Service Head (DG)
  function openStaffForm(staffId = null) {
    if (!canManageServicesAndStaff()) return;
    const user = getCurrentUser();
    const existing = staffId ? getStaffById(staffId) : null;
    const hospitalId = existing
      ? existing.hospitalId
      : user.role === "DG"
      ? user.hospitalId
      : getScopedHospitalId() || (state.hospitals[0] && state.hospitals[0].id);

    if (!hospitalId) {
      showToast("Sélectionnez d'abord un hôpital.");
      return;
    }

    const hospitalServices = state.services.filter((s) => s.hospitalId === hospitalId);
    if (hospitalServices.length === 0) {
      showToast("Créez d'abord un service dans cet hôpital avant d'ajouter du personnel.");
      return;
    }

    const existingUser = existing && existing.userId
      ? state.users.find((u) => u.id === existing.userId)
      : null;

    openModal(
      existing ? "Modifier le membre du personnel" : "Créer un personnel / Responsable de service",
      `
      <form id="staff-form" class="form-grid">
        <div class="form-group">
          <label for="st-name">Nom complet</label>
          <input id="st-name" required value="${escapeHtml(existing ? existing.name : "")}" placeholder="Ex: Dr. Sophie Delmas" />
        </div>
        <div class="form-group">
          <label for="st-role">Fonction</label>
          <select id="st-role">
            ${[
              "Responsable de service",
              "Médecin spécialiste",
              "Chirurgien",
              "Infirmier(ère) major",
              "Infirmier(ère)",
              "Secrétaire médical(e)",
            ]
              .map((r) => `<option ${existing && existing.role === r ? "selected" : ""}>${r}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="st-service">Service affecté</label>
          <select id="st-service" required>${serviceOptionsHtml(hospitalId, existing ? existing.serviceId : hospitalServices[0].id)}</select>
        </div>
        <div class="form-group">
          <label for="st-specialty">Spécialité</label>
          <input id="st-specialty" required value="${escapeHtml(existing ? existing.specialty : "")}" placeholder="Ex: Gynécologie obstétrique" />
        </div>
        <div class="form-group">
          <label for="st-phone">Téléphone</label>
          <input id="st-phone" required value="${escapeHtml(existing ? existing.phone : "")}" placeholder="06..." />
        </div>
        <div class="form-group">
          <label for="st-availability">Disponibilité</label>
          <select id="st-availability">
            ${["En service", "De garde", "En consultation", "Repos"]
              .map((av) => `<option ${existing && existing.availability === av ? "selected" : ""}>${av}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group full">
          <label class="checkbox-row">
            <input id="st-is-head" type="checkbox" ${existing && existing.isServiceHead ? "checked" : ""} />
            Nommer comme Responsable (Chef) de ce service
          </label>
        </div>
        <div class="form-group full" style="border-top:1px solid var(--border);padding-top:10px">
          <label class="checkbox-row">
            <input id="st-create-login" type="checkbox" ${existingUser ? "checked" : ""} />
            Créer / Activer un compte de connexion SaaS (Responsable de service)
          </label>
        </div>
        <div class="form-group">
          <label for="st-email">E-mail professionnel</label>
          <input id="st-email" type="email" value="${escapeHtml(existing ? existing.email : "")}" placeholder="prenom.nom@hopital.fr" />
        </div>
        <div class="form-group">
          <label for="st-password">Mot de passe (si accès SaaS)</label>
          <input id="st-password" value="${escapeHtml(existingUser ? existingUser.password : "Chef2026!")}" />
        </div>
        <div id="staff-form-error" class="alert-error full" hidden></div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer" : "Ajouter"}</button>
        </div>
      </form>
      `
    );

    const roleSelect = document.getElementById("st-role");
    const isHeadCheckbox = document.getElementById("st-is-head");
    roleSelect.addEventListener("change", () => {
      if (roleSelect.value === "Responsable de service") {
        isHeadCheckbox.checked = true;
      }
    });

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("staff-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const createLogin = document.getElementById("st-create-login").checked;
      const email = document.getElementById("st-email").value.trim().toLowerCase();
      const password = document.getElementById("st-password").value;
      const errBox = document.getElementById("staff-form-error");

      if (createLogin && (!email || !password)) {
        errBox.textContent = "Renseignez un e-mail et un mot de passe pour activer l'accès SaaS.";
        errBox.hidden = false;
        return;
      }
      if (createLogin) {
        const dup = state.users.find(
          (u) => u.email.toLowerCase() === email && (!existingUser || u.id !== existingUser.id)
        );
        if (dup) {
          errBox.textContent = "Cet e-mail est déjà utilisé par un autre compte.";
          errBox.hidden = false;
          return;
        }
      }

      const staffIdVal = existing ? existing.id : uid("st");
      const serviceIdVal = document.getElementById("st-service").value;
      const isHead = isHeadCheckbox.checked;
      let linkedUserId = existingUser ? existingUser.id : null;

      if (createLogin) {
        const accountObj = {
          id: linkedUserId || uid("u_srv"),
          name: document.getElementById("st-name").value.trim(),
          email,
          password,
          role: "SERVICE_HEAD",
          hospitalId,
          serviceId: serviceIdVal,
          staffId: staffIdVal,
          phone: document.getElementById("st-phone").value.trim(),
          active: true,
        };
        if (linkedUserId) {
          state.users = state.users.map((u) => (u.id === linkedUserId ? accountObj : u));
        } else {
          state.users.push(accountObj);
          linkedUserId = accountObj.id;
        }
      } else if (existingUser) {
        state.users = state.users.filter((u) => u.id !== existingUser.id);
        linkedUserId = null;
      }

      const staffObj = {
        id: staffIdVal,
        hospitalId,
        serviceId: serviceIdVal,
        name: document.getElementById("st-name").value.trim(),
        role: document.getElementById("st-role").value,
        specialty: document.getElementById("st-specialty").value.trim(),
        phone: document.getElementById("st-phone").value.trim(),
        email,
        availability: document.getElementById("st-availability").value,
        isServiceHead: isHead,
        userId: linkedUserId,
      };

      if (existing) {
        state.staff = state.staff.map((st) => (st.id === existing.id ? staffObj : st));
      } else {
        state.staff.push(staffObj);
      }

      if (isHead) {
        state.services = state.services.map((srv) =>
          srv.id === serviceIdVal ? { ...srv, headStaffId: staffIdVal } : srv
        );
      }

      saveState();
      closeModal();
      renderApp();
      showToast(existing ? "Personnel mis à jour." : "Personnel ajouté.");
    });
  }

  // Form 5: Patients
  function openPatientForm(patientId = null) {
    const user = getCurrentUser();
    const existing = patientId ? getPatientById(patientId) : null;
    const hospitalId = existing
      ? existing.hospitalId
      : user.hospitalId || getScopedHospitalId() || (state.hospitals[0] && state.hospitals[0].id);

    const services = state.services.filter((s) => s.hospitalId === hospitalId);
    if (!hospitalId || services.length === 0) {
      showToast("Créez d'abord au moins un service dans l'hôpital.");
      return;
    }

    const defaultServiceId = existing
      ? existing.serviceId
      : user.role === "SERVICE_HEAD" && user.serviceId
      ? user.serviceId
      : services[0].id;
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
          <input id="p-dossier" required value="${escapeHtml(existing ? existing.dossier : `DOS-2026-${String(state.patients.length + 101)}`)}" />
        </div>
        <div class="form-group">
          <label for="p-age">Âge</label>
          <input id="p-age" type="number" min="0" max="130" required value="${existing ? existing.age : 40}" />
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
          <label for="p-service">Service</label>
          <select id="p-service" required>${serviceOptionsHtml(hospitalId, defaultServiceId)}</select>
        </div>
        <div class="form-group">
          <label for="p-doctor">Médecin référent</label>
          <select id="p-doctor">${staffOptionsHtml(hospitalId, existing ? existing.doctorId : "", true)}</select>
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
          <textarea id="p-diagnosis" required>${escapeHtml(existing ? existing.diagnosis : "")}</textarea>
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
        hospitalId,
        serviceId: document.getElementById("p-service").value,
        doctorId: document.getElementById("p-doctor").value,
        dossier: document.getElementById("p-dossier").value.trim(),
        name: document.getElementById("p-name").value.trim(),
        age: Number(document.getElementById("p-age").value) || 0,
        gender: document.getElementById("p-gender").value,
        bloodGroup: document.getElementById("p-blood").value,
        phone: document.getElementById("p-phone").value.trim() || "—",
        status: document.getElementById("p-status").value,
        admissionDate: document.getElementById("p-date").value,
        diagnosis: document.getElementById("p-diagnosis").value.trim(),
      };
      if (existing) {
        state.patients = state.patients.map((p) => (p.id === existing.id ? payload : p));
        showToast("Dossier patient mis à jour.");
      } else {
        state.patients.unshift(payload);
        showToast("Patient enregistré.");
      }
      saveState();
      closeModal();
      renderApp();
    });
  }

  function openPatientDetail(patientId) {
    const p = getPatientById(patientId);
    if (!p) return;
    const h = getHospitalById(p.hospitalId);
    const srv = getServiceById(p.serviceId);
    const doc = getStaffById(p.doctorId);
    const bed = state.beds.find((b) => b.patientId === p.id);

    openModal(
      `Dossier ${p.dossier} — ${p.name}`,
      `
      <div class="detail-list">
        <div class="detail-box"><span>Âge / Sexe</span><strong>${p.age} ans · ${escapeHtml(p.gender)}</strong></div>
        <div class="detail-box"><span>Groupe sanguin</span><strong>${escapeHtml(p.bloodGroup)}</strong></div>
        <div class="detail-box"><span>Établissement</span><strong>${escapeHtml(h ? h.name : "—")}</strong></div>
        <div class="detail-box"><span>Service</span><strong>${escapeHtml(srv ? srv.name : "—")}</strong></div>
        <div class="detail-box"><span>Médecin référent</span><strong>${escapeHtml(doc ? doc.name : "Non assigné")}</strong></div>
        <div class="detail-box"><span>Lit attribué</span><strong>${escapeHtml(bed ? bed.code : "Aucun")}</strong></div>
        <div class="detail-box full"><span>Diagnostic / Notes cliniques</span><div>${escapeHtml(p.diagnosis)}</div></div>
      </div>
      <div class="form-actions" style="margin-top:16px">
        <button type="button" class="btn btn-secondary" id="detail-close-btn">Fermer</button>
        <button type="button" class="btn btn-primary" id="detail-edit-btn">Modifier</button>
      </div>
      `
    );
    document.getElementById("detail-close-btn").addEventListener("click", closeModal);
    document.getElementById("detail-edit-btn").addEventListener("click", () => openPatientForm(p.id));
  }

  // Form 6: Appointments
  function openAppointmentForm(appointmentId = null) {
    const user = getCurrentUser();
    const existing = appointmentId ? state.appointments.find((a) => a.id === appointmentId) : null;
    const hospitalId = existing
      ? existing.hospitalId
      : user.hospitalId || getScopedHospitalId() || (state.hospitals[0] && state.hospitals[0].id);

    const patients = state.patients.filter((p) => p.hospitalId === hospitalId);
    const services = state.services.filter((s) => s.hospitalId === hospitalId);
    if (!hospitalId || patients.length === 0 || services.length === 0) {
      showToast("Il faut au moins un patient et un service dans cet hôpital.");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    openModal(
      existing ? "Modifier le rendez-vous" : "Nouveau rendez-vous",
      `
      <form id="appointment-form" class="form-grid">
        <div class="form-group">
          <label for="a-patient">Patient</label>
          <select id="a-patient" required>${patientOptionsHtml(hospitalId, existing ? existing.patientId : "")}</select>
        </div>
        <div class="form-group">
          <label for="a-service">Service</label>
          <select id="a-service" required>${serviceOptionsHtml(hospitalId, existing ? existing.serviceId : user.serviceId || services[0].id)}</select>
        </div>
        <div class="form-group">
          <label for="a-doctor">Médecin</label>
          <select id="a-doctor">${staffOptionsHtml(hospitalId, existing ? existing.doctorId : "", true)}</select>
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
          <label for="a-reason">Motif</label>
          <input id="a-reason" required value="${escapeHtml(existing ? existing.reason : "")}" placeholder="Consultation de suivi..." />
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
        hospitalId,
        patientId: document.getElementById("a-patient").value,
        serviceId: document.getElementById("a-service").value,
        doctorId: document.getElementById("a-doctor").value,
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
      renderApp();
    });
  }

  // Form 7: Beds
  function openBedForm(bedId = null) {
    const user = getCurrentUser();
    const existing = bedId ? state.beds.find((b) => b.id === bedId) : null;
    const hospitalId = existing
      ? existing.hospitalId
      : user.hospitalId || getScopedHospitalId() || (state.hospitals[0] && state.hospitals[0].id);

    const services = state.services.filter((s) => s.hospitalId === hospitalId);
    if (!hospitalId || services.length === 0) {
      showToast("Créez d'abord un service dans cet hôpital.");
      return;
    }

    openModal(
      existing ? `Gérer le lit ${existing.code}` : "Ajouter un lit",
      `
      <form id="bed-form" class="form-grid">
        <div class="form-group">
          <label for="b-code">Code lit / chambre</label>
          <input id="b-code" required value="${escapeHtml(existing ? existing.code : "")}" placeholder="Ex: CH-302" />
        </div>
        <div class="form-group">
          <label for="b-service">Service</label>
          <select id="b-service" required>${serviceOptionsHtml(hospitalId, existing ? existing.serviceId : user.serviceId || services[0].id)}</select>
        </div>
        <div class="form-group">
          <label for="b-status">Statut</label>
          <select id="b-status">
            ${["Disponible", "Occupé", "Maintenance"]
              .map((st) => `<option ${existing && existing.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="b-patient">Patient attribué</label>
          <select id="b-patient">${patientOptionsHtml(hospitalId, existing ? existing.patientId : "", true)}</select>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="form-cancel-btn">Annuler</button>
          <button type="submit" class="btn btn-primary">${existing ? "Enregistrer" : "Ajouter le lit"}</button>
        </div>
      </form>
      `
    );

    const statusSelect = document.getElementById("b-status");
    const patientSelect = document.getElementById("b-patient");
    patientSelect.addEventListener("change", () => {
      if (patientSelect.value) statusSelect.value = "Occupé";
      else if (statusSelect.value === "Occupé") statusSelect.value = "Disponible";
    });
    statusSelect.addEventListener("change", () => {
      if (statusSelect.value !== "Occupé") patientSelect.value = "";
    });

    document.getElementById("form-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("bed-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const chosenPatient = patientSelect.value;
      const chosenStatus = chosenPatient ? "Occupé" : statusSelect.value === "Occupé" ? "Disponible" : statusSelect.value;
      const payload = {
        id: existing ? existing.id : uid("b"),
        hospitalId,
        serviceId: document.getElementById("b-service").value,
        code: document.getElementById("b-code").value.trim(),
        status: chosenStatus,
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
      renderApp();
    });
  }

  // Sidebar mobile toggle
  function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("open");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("open");
  }

  // Event bindings
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = attemptLogin(loginEmailInput.value, loginPasswordInput.value);
    if (!res.ok) {
      loginError.textContent = res.error;
      loginError.hidden = false;
      return;
    }
    loginError.hidden = true;
    renderAuthOrApp();
    showToast(`Bienvenue, ${res.user.name}`);
  });

  quickAccountsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-quick-login]");
    if (!btn) return;
    const user = state.users.find((u) => u.id === btn.dataset.quickLogin);
    if (!user) return;
    loginEmailInput.value = user.email;
    loginPasswordInput.value = user.password;
    const res = attemptLogin(user.email, user.password);
    if (!res.ok) {
      loginError.textContent = res.error;
      loginError.hidden = false;
      return;
    }
    renderAuthOrApp();
    showToast(`Connecté en tant que ${ROLE_LABELS[user.role]}`);
  });

  navMenu.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-view]");
    if (!btn) return;
    currentView = btn.dataset.view;
    closeSidebar();
    renderApp();
  });

  document.getElementById("logout-btn").addEventListener("click", logout);
  document.getElementById("open-sidebar-btn").addEventListener("click", openSidebar);
  document.getElementById("close-sidebar-btn").addEventListener("click", closeSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);

  globalHospitalFilter.addEventListener("change", () => {
    superAdminHospitalFilter = globalHospitalFilter.value;
    renderApp();
  });

  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
  });

  // View Toolbar Filters
  ["search-hospitals", "filter-hospital-status"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderHospitals)
  );
  document.getElementById("search-directors").addEventListener("input", renderDirectors);
  ["search-services", "filter-service-status"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderServices)
  );
  ["search-staff", "filter-staff-service", "filter-staff-role"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderStaff)
  );
  ["search-patients", "filter-patient-status", "filter-patient-service"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderPatients)
  );
  ["search-appointments", "filter-appointment-status"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderAppointments)
  );
  document.getElementById("filter-bed-status").addEventListener("change", renderBeds);

  // View Primary Add Buttons
  document.getElementById("add-hospital-btn").addEventListener("click", () => openHospitalForm());
  document.getElementById("add-director-btn").addEventListener("click", () => openDirectorForm());
  document.getElementById("add-service-btn").addEventListener("click", () => openServiceForm());
  document.getElementById("add-staff-btn").addEventListener("click", () => openStaffForm());
  document.getElementById("add-patient-btn").addEventListener("click", () => openPatientForm());
  document.getElementById("add-appointment-btn").addEventListener("click", () => openAppointmentForm());
  document.getElementById("add-bed-btn").addEventListener("click", () => openBedForm());

  // Delegated Actions in main content
  document.getElementById("main-content").addEventListener("click", (e) => {
    const gotoBtn = e.target.closest("[data-goto]");
    if (gotoBtn) {
      currentView = gotoBtn.dataset.goto;
      renderApp();
      return;
    }

    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;

    switch (action) {
      case "inspect-hospital":
        superAdminHospitalFilter = id;
        currentView = "services";
        renderApp();
        showToast("Filtré sur cet établissement.");
        break;
      case "edit-hospital":
        openHospitalForm(id);
        break;
      case "delete-hospital": {
        const h = getHospitalById(id);
        openConfirmModal(
          "Supprimer l'hôpital (société)",
          `Voulez-vous supprimer « ${h ? h.name : "cet hôpital"} » ainsi que ses comptes DG, services, personnels et dossiers associés ?`,
          () => {
            state.hospitals = state.hospitals.filter((item) => item.id !== id);
            state.users = state.users.filter((u) => u.hospitalId !== id);
            state.services = state.services.filter((s) => s.hospitalId !== id);
            state.staff = state.staff.filter((s) => s.hospitalId !== id);
            state.patients = state.patients.filter((p) => p.hospitalId !== id);
            state.appointments = state.appointments.filter((a) => a.hospitalId !== id);
            state.beds = state.beds.filter((b) => b.hospitalId !== id);
            if (superAdminHospitalFilter === id) superAdminHospitalFilter = "all";
            saveState();
            renderApp();
            showToast("Société hospitalière supprimée.");
          }
        );
        break;
      }
      case "edit-director":
        openDirectorForm(id);
        break;
      case "toggle-director":
        state.users = state.users.map((u) => (u.id === id ? { ...u, active: !u.active } : u));
        saveState();
        renderApp();
        showToast("Statut du compte DG modifié.");
        break;
      case "delete-director":
        openConfirmModal("Supprimer le compte DG", "Voulez-vous supprimer ce compte Directeur Général ?", () => {
          state.users = state.users.filter((u) => u.id !== id);
          saveState();
          renderApp();
          showToast("Compte DG supprimé.");
        });
        break;
      case "edit-service":
        openServiceForm(id);
        break;
      case "delete-service": {
        const srv = getServiceById(id);
        openConfirmModal(
          "Supprimer le service",
          `Voulez-vous supprimer le service « ${srv ? srv.name : ""} » ?`,
          () => {
            state.services = state.services.filter((s) => s.id !== id);
            state.staff = state.staff.map((st) => (st.serviceId === id ? { ...st, serviceId: "", isServiceHead: false } : st));
            saveState();
            renderApp();
            showToast("Service supprimé.");
          }
        );
        break;
      }
      case "edit-staff":
        openStaffForm(id);
        break;
      case "delete-staff": {
        const st = getStaffById(id);
        openConfirmModal(
          "Supprimer le membre",
          `Voulez-vous retirer ${st ? st.name : "ce membre"} du personnel ?`,
          () => {
            if (st && st.userId) {
              state.users = state.users.filter((u) => u.id !== st.userId);
            }
            state.staff = state.staff.filter((item) => item.id !== id);
            state.services = state.services.map((srv) =>
              srv.headStaffId === id ? { ...srv, headStaffId: "" } : srv
            );
            saveState();
            renderApp();
            showToast("Membre du personnel supprimé.");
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
      case "delete-patient":
        openConfirmModal("Supprimer le dossier", "Voulez-vous supprimer ce dossier patient ?", () => {
          state.patients = state.patients.filter((p) => p.id !== id);
          state.appointments = state.appointments.filter((a) => a.patientId !== id);
          state.beds = state.beds.map((b) => (b.patientId === id ? { ...b, status: "Disponible", patientId: "" } : b));
          saveState();
          renderApp();
          showToast("Dossier patient supprimé.");
        });
        break;
      case "complete-appointment":
        state.appointments = state.appointments.map((a) => (a.id === id ? { ...a, status: "Terminé" } : a));
        saveState();
        renderApp();
        showToast("Rendez-vous marqué comme terminé.");
        break;
      case "edit-appointment":
        openAppointmentForm(id);
        break;
      case "delete-appointment":
        openConfirmModal("Supprimer le rendez-vous", "Voulez-vous supprimer ce rendez-vous ?", () => {
          state.appointments = state.appointments.filter((a) => a.id !== id);
          saveState();
          renderApp();
          showToast("Rendez-vous supprimé.");
        });
        break;
      case "edit-bed":
        openBedForm(id);
        break;
      case "delete-bed":
        openConfirmModal("Supprimer le lit", "Voulez-vous supprimer ce lit ?", () => {
          state.beds = state.beds.filter((b) => b.id !== id);
          saveState();
          renderApp();
          showToast("Lit supprimé.");
        });
        break;
    }
  });

  // Export, Import, Reset
  document.getElementById("export-data-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medigest-saas-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Base de données exportée en JSON.");
  });

  const importInput = document.getElementById("import-file-input");
  document.getElementById("import-data-btn").addEventListener("click", () => importInput.click());
  importInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.hospitals) || !Array.isArray(parsed.users)) {
          showToast("Fichier JSON invalide.");
          return;
        }
        state = parsed;
        saveState();
        if (!getCurrentUser()) {
          logout();
        } else {
          renderApp();
        }
        showToast("Sauvegarde importée avec succès.");
      } catch (_) {
        showToast("Impossible de lire le fichier JSON.");
      }
    };
    reader.readAsText(file);
    importInput.value = "";
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    openConfirmModal(
      "Réinitialiser la plateforme",
      "Les données locales seront restaurées avec les établissements hospitaliers initiaux et les comptes par défaut.",
      () => {
        state = createInitialData();
        saveState();
        currentUserId = state.users[0].id;
        saveSessionUserId(currentUserId);
        superAdminHospitalFilter = "all";
        currentView = "dashboard";
        renderAuthOrApp();
        showToast("Données initiales restaurées.");
      }
    );
  });

  authDbConfigBtn.addEventListener("click", openDatabaseModal);
  sidebarDbBtn.addEventListener("click", openDatabaseModal);

  // Init
  renderAuthOrApp();
  if (isDbConnected()) {
    pullFromSupabase(dbConfig, true);
  }
})();
