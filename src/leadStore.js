const STORAGE_KEY = "crm-leads";

export function validateLead(lead) {
  const errors = [];

  if (!lead.name?.trim()) {
    errors.push("Имя клиента обязательно");
  }

  if (!lead.phone?.trim()) {
    errors.push("Телефон обязателен");
  }

  return errors;
}

export function createLead(input) {
  return {
    id: crypto.randomUUID(),
    name: input.name?.trim() ?? "",
    phone: input.phone?.trim() ?? "",
    source: input.source ?? "Холодный",
    responsible: input.responsible ?? "Лидоруб",
    stage: input.stage ?? "Новый лид",
    requestedTz: Boolean(input.requestedTz),
    createdAt: new Date().toISOString(),
  };
}

export function loadLeads(storage = globalThis.localStorage) {
  if (!storage) {
    return [];
  }

  try {
    const rawValue = storage.getItem(STORAGE_KEY);
    return rawValue ? JSON.parse(rawValue) : [];
  } catch {
    return [];
  }
}

export function saveLeads(leads, storage = globalThis.localStorage) {
  if (!storage) {
    return;
  }

  storage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

export function updateLeadStage(leads, id, stage) {
  return leads.map((lead) => (lead.id === id ? { ...lead, stage } : lead));
}
