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
 * The task a project cost belongs to.
 */
export type ProjectCostTaskDto = {

  /**
   * The unique identifier of the task.
   */
  id: string;

  /**
   * The name of the task.
   */
  name: string;

  /**
   * The task's short ID, unique within the workspace.
   */
  shortId: string | null;

  /**
   * The task's WBS number within its project, such as 1.2.3.
   */
  wbs: string;
};
