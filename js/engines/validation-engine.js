function parseNumericValue(rawValue) {
  if (typeof rawValue === "number") return rawValue;
  if (rawValue === null || rawValue === undefined || rawValue === "") return null;
  const normalized = String(rawValue).replaceAll(",", "").trim();
  if (normalized === "") return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

function validateText(field, rawValue) {
  const value = String(rawValue ?? "").trim();
  if (field.required && !value) return { error: `${field.label}還沒填。` };
  if (field.maxLength && value.length > field.maxLength) {
    return { error: `${field.label}最多 ${field.maxLength} 個字。` };
  }
  return { value };
}

function validateNumber(field, rawValue) {
  const value = parseNumericValue(rawValue);
  if (value === null) {
    return field.required ? { error: `${field.label}還沒填。` } : { value: null };
  }
  if (Number.isNaN(value)) return { error: `${field.label}必須是數字。` };
  if (field.integer && !Number.isInteger(value)) {
    return { error: `${field.label}請輸入整數。` };
  }
  if (field.min !== undefined && value < field.min) {
    return { error: `${field.label}不能小於 ${field.min}。` };
  }
  if (field.max !== undefined && value > field.max) {
    return { error: `${field.label}不能大於 ${field.max}。` };
  }
  return { value };
}

function validateChoice(field, rawValue) {
  const allowedValues = (field.options ?? []).map((option) => option.value);
  if (field.required && (rawValue === undefined || rawValue === null || rawValue === "")) {
    return { error: `請選擇${field.label}。` };
  }
  if (!allowedValues.includes(rawValue)) {
    return { error: `${field.label}的選項無效。` };
  }
  return { value: rawValue };
}

function applyQuestionRules(question, values, allAnswers, errors) {
  (question.rules ?? []).forEach((rule) => {
    if (rule.type === "sumMax") {
      const sum = rule.fields.reduce((total, fieldId) => total + (values[fieldId] ?? 0), 0);
      if (sum > rule.max) errors[rule.fields.at(-1)] = rule.message;
    }

    if (rule.type === "greaterOrEqual") {
      const source = rule.scope === "allAnswers" ? { ...allAnswers, ...values } : values;
      const left = source[rule.field];
      const right = source[rule.compareField];
      if (Number.isFinite(left) && Number.isFinite(right) && left < right) {
        errors[rule.compareField] = rule.message;
      }
    }

    if (rule.type === "weeklyOccupiedMax") {
      const source = rule.scope === "allAnswers" ? { ...allAnswers, ...values } : values;
      const weeklyOccupied = (source.weeklyHours ?? 0)
        + (source.weeklyOvertime ?? 0)
        + ((source.dailyCommuteHours ?? 0) * (source.workdaysPerWeek ?? 0));
      if (weeklyOccupied > rule.max) errors[rule.targetField] = rule.message;
    }
  });
}

export function validateQuestion(question, rawValues, allAnswers = {}) {
  const values = {};
  const errors = {};

  question.fields.forEach((field) => {
    let result;
    if (field.type === "text") result = validateText(field, rawValues[field.id]);
    else if (field.type === "choice") result = validateChoice(field, rawValues[field.id]);
    else result = validateNumber(field, rawValues[field.id]);

    if (result.error) errors[field.id] = result.error;
    else values[field.id] = result.value;
  });

  if (Object.keys(errors).length === 0) {
    applyQuestionRules(question, values, allAnswers, errors);
  }

  return {
    valid: Object.keys(errors).length === 0,
    values,
    errors
  };
}
