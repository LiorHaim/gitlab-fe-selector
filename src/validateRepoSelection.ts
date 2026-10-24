import type { CustomFieldValidator } from '@backstage/plugin-scaffolder-react';
import { parseRepoUrl } from './utils/gitlab';

/**
 * Validates the GitLabGroupPicker's value.
 *
 * Shared by both entry points — `plugin.ts` (RHDH 1.10, legacy frontend
 * system) and `alpha.ts` (RHDH 2.1, new frontend system) — so the field
 * accepts and rejects exactly the same values whichever RHDH loads it.
 */
export const validateRepoSelection: CustomFieldValidator<string> = (
  value,
  fieldValidation,
) => {
  if (!value) {
    fieldValidation.addError('Please select a GitLab group and repository.');
    return;
  }
  if (typeof value === 'string' && !parseRepoUrl(value)) {
    fieldValidation.addError('Invalid repository selection format.');
  }
};
