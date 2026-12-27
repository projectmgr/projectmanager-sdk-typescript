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
 * A workspace category for project costs, with the roles it holds in the workspace. Returned by
 * the category endpoints for the category picker and editor; a cost's own category carries only
 * its id, name and colour.
 */
export type ProjectCostCategoryDetailDto = {

  /**
   * The unique identifier of the category.
   */
  id: string;

  /**
   * The name of the category.
   */
  name: string;

  /**
   * The colour the category is shown in.
   */
  colour: string;

  /**
   * True if this is the category a cost gets when it's created without one. Exactly one
   * category in the workspace is the default.
   */
  isDefault: boolean;

  /**
   * True if this is the category new resource costs get. Exactly one category in the workspace
   * is the resource default.
   */
  isResourceDefault: boolean;

  /**
   * True for "No Category", which every workspace has. It can't be renamed or deleted, but it
   * can be given a colour and made the default or the resource default. A deleted category's
   * costs, and any default it held, move to it.
   */
  isSystem: boolean;
};
