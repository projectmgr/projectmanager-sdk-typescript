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
 * The data used to create an itemised cost on a Project.
 *
 * Only Name is required. Every other value has a default: Type is Planned, Quantity is 1,
 * Unit Cost is 0, Date is today, and Unit and Category are the workspace's defaults. Tags,
 * comments and files are added after the cost is created.
 */
export type ProjectCostCreateDto = {

  /**
   * Planned or Actual. Defaults to Planned.
   */
  costType: string | null;

  /**
   * The name of this cost, up to 250 characters. Required.
   */
  name: string;

  /**
   * A description of this cost, in Markdown. It is stored exactly as sent.
   */
  description: string | null;

  /**
   * How many units this cost is for, from 0 to 99,999 with up to two decimal places.
   * Defaults to 1.
   */
  quantity: number | null;

  /**
   * The unique identifier of the cost unit. Defaults to the workspace's default unit.
   */
  unitId: string | null;

  /**
   * The cost of one unit, from -90,000,000,000,000 to 90,000,000,000,000 with up to two decimal
   * places. Defaults to 0. Quantity × Unit Cost, rounded to two decimal places, must be within
   * the same range.
   */
  unitCost: number | null;

  /**
   * The unique identifier of the cost category. Defaults to the workspace's default category.
   */
  categoryId: string | null;

  /**
   * The unique identifier of the task this cost belongs to. It must be a task in this project,
   * which can be a summary task. Leave it empty for a cost on the project itself.
   */
  taskId: string | null;

  /**
   * The unique identifier of the person this cost is for: any Resource in the workspace. It is
   * a label only and doesn't change the unit cost.
   */
  resourceId: string | null;

  /**
   * The date of this cost. Defaults to today.
   */
  costDate: string | null;

  /**
   * True if this cost can be billed to the customer.
   */
  isBillable: boolean;

  /**
   * True if this cost should be reimbursed to whoever paid it.
   */
  isReimbursable: boolean;
};
