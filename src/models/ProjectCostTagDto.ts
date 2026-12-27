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
 * A workspace Tag on a project cost. Each cost can have zero, one or many tags to help you
 * classify it.
 */
export type ProjectCostTagDto = {

  /**
   * The unique identifier of the Tag.
   */
  id: string;

  /**
   * The name of the Tag.
   */
  name: string;

  /**
   * The color that will be used to represent this Tag visually, in HTML RGB syntax such as
   * `#0088FF`.
   */
  color: string;
};
