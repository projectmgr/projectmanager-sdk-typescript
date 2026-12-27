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
 * The changes to make to an itemised cost.
 *
 * Only the values sent are changed; anything left out keeps its current value. The task and the
 * person can be cleared by sending them as null, and the description by sending it empty. A
 * cost's type can't be changed, and its tags, comments and files are managed separately.
 */
export type ProjectCostUpdateDto = {

  /**
   * The name of this cost, up to 250 characters. It can't be empty.
   */
  name: string | null;

  /**
   * A description of this cost, in Markdown. It is stored exactly as sent; send an empty
   * description to remove it.
   */
  description: string | null;

  /**
   * How many units this cost is for, from 0 to 99,999 with up to two decimal places.
   */
  quantity: number | null;

  /**
   * The unique identifier of the cost unit.
   */
  unitId: string | null;

  /**
   * The cost of one unit, from -90,000,000,000,000 to 90,000,000,000,000 with up to two decimal
   * places. Quantity × Unit Cost, rounded to two decimal places, must be within the same range,
   * with whichever of the two is not sent taken from the cost as it is.
   */
  unitCost: number | null;

  /**
   * The unique identifier of the cost category.
   */
  categoryId: string | null;

  /**
   * The unique identifier of the task this cost belongs to. It must be a task in the cost's
   * project, which can be a summary task. Send null to move the cost to the project itself.
   */
  taskId: string | null;

  /**
   * The unique identifier of the person this cost is for: any Resource in the workspace. It is
   * a label only and doesn't change the unit cost. Send null to remove the person.
   */
  resourceId: string | null;

  /**
   * The date of this cost.
   */
  costDate: string | null;

  /**
   * True if this cost can be billed to the customer.
   */
  isBillable: boolean | null;

  /**
   * True if this cost should be reimbursed to whoever paid it.
   */
  isReimbursable: boolean | null;
};
