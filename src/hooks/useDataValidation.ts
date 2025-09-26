import { useState, useEffect } from 'react';

interface ValidationRule {
  field: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean;
  message: string;
}

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export const useDataValidation = (data: Record<string, any>, rules: ValidationRule[]) => {
  const [validation, setValidation] = useState<ValidationResult>({
    isValid: true,
    errors: {}
  });

  useEffect(() => {
    const errors: Record<string, string> = {};

    rules.forEach(rule => {
      const value = data[rule.field];

      // Check required
      if (rule.required && (!value || (typeof value === 'string' && !value.trim()))) {
        errors[rule.field] = rule.message;
        return;
      }

      // Skip other validations if field is empty and not required
      if (!value) return;

      // Check min length
      if (rule.minLength && value.length < rule.minLength) {
        errors[rule.field] = rule.message;
        return;
      }

      // Check max length
      if (rule.maxLength && value.length > rule.maxLength) {
        errors[rule.field] = rule.message;
        return;
      }

      // Check pattern
      if (rule.pattern && !rule.pattern.test(value)) {
        errors[rule.field] = rule.message;
        return;
      }

      // Check custom validation
      if (rule.custom && !rule.custom(value)) {
        errors[rule.field] = rule.message;
        return;
      }
    });

    setValidation({
      isValid: Object.keys(errors).length === 0,
      errors
    });
  }, [data, rules]);

  return validation;
};

// Regras de validação comuns
export const commonValidationRules = {
  email: {
    field: 'email',
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Email inválido'
  },
  password: {
    field: 'password',
    required: true,
    minLength: 6,
    message: 'Senha deve ter pelo menos 6 caracteres'
  },
  name: {
    field: 'name',
    required: true,
    minLength: 2,
    maxLength: 50,
    message: 'Nome deve ter entre 2 e 50 caracteres'
  },
  price: {
    field: 'price',
    required: true,
    custom: (value: string) => parseFloat(value) > 0,
    message: 'Preço deve ser maior que zero'
  },
  nif: {
    field: 'nif',
    required: true,
    pattern: /^\d{9}$/,
    message: 'NIF deve ter 9 dígitos'
  }
};