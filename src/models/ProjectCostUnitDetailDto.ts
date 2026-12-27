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
 * A workspace unit of measure for project costs, with the roles it holds in the workspace.
 * Returned by the unit endpoints for the unit picker and editor; a cost's own unit carries only
 * its id and name.
 */
export type ProjectCostUnitDetailDto = {

  /**
   * The unique identifier of the unit.
   */
  id: string;

  /**
   * The name of the unit.
   */
  name: string;

  /**
   * True if this is the unit a cost gets when it's created without one. Exactly one unit in the
   * workspace is the default.
   */
  isDefault: boolean;

  /**
   * True if this is the unit resource costs are measured in. Always Hour: the role can't be
   * moved.
   */
  isResourceDefault: boolean;

  /**
   * True for Each and Hour, which every workspace has. They can't be renamed or deleted, but
   * either can be made the default. When the unit holding the default is deleted, the role
   * returns to Each.
   */
  isSystem: boolean;
};
