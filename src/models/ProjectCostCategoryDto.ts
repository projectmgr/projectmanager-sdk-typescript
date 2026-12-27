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
 * A workspace category for project costs, such as Materials or Travel.
 */
export type ProjectCostCategoryDto = {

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
};
