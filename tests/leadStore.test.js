import test from "node:test";
import assert from "node:assert/strict";

import { loadLeads, saveLeads, updateLeadStage, validateLead } from "../src/leadStore.js";

function createStorage(initialValue = null) {
  return {
    data: initialValue,
    setItem(key, value) {
      this.data = value;
    },
    getItem(key) {
      return this.data;
    },
    removeItem(key) {
      this.data = null;
    },
  };
}

test("validateLead returns errors for missing required fields", () => {
  const errors = validateLead({ name: "", phone: "" });

  assert.ok(errors.includes("Имя клиента обязательно"));
  assert.ok(errors.includes("Телефон обязателен"));
});

test("updateLeadStage changes the selected stage", () => {
  const leads = [{ id: "1", stage: "Новый лид" }];
  const updated = updateLeadStage(leads, "1", "Отказ");

  assert.equal(updated[0].stage, "Отказ");
});

test("saveLeads and loadLeads round-trip data", () => {
  const storage = createStorage();
  const leads = [{ id: "1", name: "Аня", phone: "+79999999999" }];

  saveLeads(leads, storage);
  const loaded = loadLeads(storage);

  assert.deepEqual(loaded, leads);
});
