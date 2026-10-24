import { createPlugin } from '@backstage/core-plugin-api';
import { createScaffolderFieldExtension } from '@backstage/plugin-scaffolder-react';
import {
  GitLabGroupPicker,
  type GitLabGroupPickerUiOptions,
} from './components/GitLabGroupPicker';
import { validateRepoSelection } from './validateRepoSelection';

export const gitlabFeSelectorPlugin = createPlugin({
  id: 'gitlab-fe-selector',
});

export const GitLabGroupPickerFieldExtension = gitlabFeSelectorPlugin.provide(
  // Type arguments are explicit because scaffolder-react 2.x types the default
  // `ui:options` too broadly to match the picker's own options type.
  createScaffolderFieldExtension<string, GitLabGroupPickerUiOptions>({
    name: 'GitLabGroupPicker',
    component: GitLabGroupPicker,
    validation: validateRepoSelection,
  }),
);

export default gitlabFeSelectorPlugin;
