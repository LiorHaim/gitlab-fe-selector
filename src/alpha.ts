/**
 * The GitLab group picker for Backstage's new frontend system, which RHDH
 * 2.1 uses exclusively. RHDH 1.10 keeps loading the legacy plugin from the
 * root export (`index.ts`); both register the same `GitLabGroupPicker`
 * field with the same component and validation.
 *
 * Exported as `./alpha` rather than at the root so that nothing RHDH 1.10
 * loads changes.
 */
import {
  createFrontendPlugin,
  type FrontendPlugin,
} from '@backstage/frontend-plugin-api';
import {
  createFormField,
  FormFieldBlueprint,
} from '@backstage/plugin-scaffolder-react/alpha';
import { validateRepoSelection } from './validateRepoSelection';

/**
 * `scaffolder-form-field:gitlab-fe-selector/gitlab-group-picker`.
 *
 * The blueprint attaches itself to the scaffolder's form-field API, so a
 * field from this plugin reaches every template without app wiring. The
 * field `name` is what templates reference (`ui:field: GitLabGroupPicker`)
 * and must not change, or existing templates lose the picker.
 */
const gitlabGroupPickerField = FormFieldBlueprint.make({
  name: 'gitlab-group-picker',
  params: {
    field: async () => {
      const { GitLabGroupPicker } = await import(
        './components/GitLabGroupPicker'
      );
      return createFormField({
        name: 'GitLabGroupPicker',
        component: GitLabGroupPicker,
        validation: validateRepoSelection,
      });
    },
  },
});

/**
 * Annotated as `FrontendPlugin` because declaration emit cannot name the
 * inferred type. The annotation keeps `$$type: '@backstage/FrontendPlugin'`,
 * which is what the RHDH CLI reads to register the entry point.
 */
const gitlabFeSelectorPlugin: FrontendPlugin = createFrontendPlugin({
  pluginId: 'gitlab-fe-selector',
  extensions: [gitlabGroupPickerField],
});

export default gitlabFeSelectorPlugin;
