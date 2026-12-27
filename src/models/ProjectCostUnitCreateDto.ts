/**
 * ProjectManager API for TypeScript
 *
 * (c) ProjectManager.com, Inc.
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 *
 * @author     ProjectManager.com <support@projectmanager.com>
 * @copyright  ProjectManager.com, Inc.
 * @link       https://github.com/projectmgr/projectmanager-sdk-typescript
 */


/**
 * The data used to create a workspace unit of measure for project costs.
 *
 * Only Name is required. A new unit isn't the default unless asked to be.
 */
export type ProjectCostUnitCreateDto = {

  /**
   * The name of the unit, up to 50 characters. Required, and must not match the name of another
   * unit in the workspace, ignoring case and surrounding spaces.
   */
  name: string;

  /**
   * True to make the new unit the default, the unit a cost gets when it's created without one.
   * The unit that held the role loses it. Defaults to false.
   */
  isDefault: boolean | null;
};
