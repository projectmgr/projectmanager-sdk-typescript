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
 * The changes to make to a workspace category for project costs. Only the values sent change;
 * anything left out keeps its current value.
 */
export type ProjectCostCategoryUpdateDto = {

  /**
   * The new name of the category, up to 250 characters. It must not match the name of another
   * category in the workspace, ignoring case and surrounding spaces. "No Category" can't be
   * renamed.
   */
  name: string | null;

  /**
   * The colour the category is shown in.
   */
  colour: string | null;

  /**
   * True to make this category the default, the category a cost gets when it's created without
   * one. The category that held the role loses it. False isn't accepted: the workspace always
   * has a default, so the role is moved by making another category the default.
   */
  isDefault: boolean | null;

  /**
   * True to make this category the resource default, the category new resource costs get.
   * Existing resource costs keep their category. The category that held the role loses it.
   * False isn't accepted: the workspace always has a resource default, so the role is moved by
   * making another category the resource default.
   */
  isResourceDefault: boolean | null;
};
