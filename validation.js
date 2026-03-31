export const validationRules = {
  title: { required: true },
  price: { required: true, type: "number" },
  description: { required: false },
  sku: { required: true },
  image_url: { required: false, type: "url" }
};


// 🔍 Validate each row
export function validateRow(row, rules) {
  let errors = {};

  Object.keys(rules).forEach(field => {
    const value = row[field];
    const rule = rules[field];

    // Required
    if (rule.required && (!value || value === "")) {
      errors[field] = "Required field missing";
      return;
    }

    // Number check
    if (rule.type === "number" && value && isNaN(value)) {
      errors[field] = "Must be a number";
    }

    // URL check
    if (rule.type === "url" && value) {
      try {
        new URL(value);
      } catch {
        errors[field] = "Invalid URL";
      }
    }
  });

  return errors;
}