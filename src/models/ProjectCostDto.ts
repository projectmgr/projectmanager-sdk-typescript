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

import { ProjectCostCategoryDto } from "../index.js";
import { ProjectCostCommentDto } from "../index.js";
import { ProjectCostFileDto } from "../index.js";
import { ProjectCostResourceDto } from "../index.js";
import { ProjectCostTagDto } from "../index.js";
import { ProjectCostTaskDto } from "../index.js";
import { ProjectCostUnitDto } from "../index.js";

/**
 * A cost on a Project: a planned or actual amount, optionally on one of the project's tasks.
 *
 * The related unit, category, task, person, tags, comments and files are given by id, or are
 * left out. Each can be included in full as an expansion; an expansion that wasn't requested is
 * left out of the response. The numbers of comments and files are always included.
 */
export type ProjectCostDto = {

  /**
   * The unique identifier of this cost.
   */
  id: string;

  /**
   * The unique identifier of the project this cost belongs to.
   */
  projectId: string;

  /**
   * Planned or Actual.
   */
  costType: string;

  /**
   * ItemisedCost for a cost entered by a user, or ResourceCost for one that comes from a person's
   * allocations or timesheets.
   */
  costSource: string;

  /**
   * The name of this cost.
   */
  name: string;

  /**
   * A description of this cost, in Markdown. Empty when the cost has none.
   */
  description: string;

  /**
   * How many units this cost is for.
   */
  quantity: number;

  /**
   * The unique identifier of the cost unit.
   */
  unitId: string;

  /**
   * The cost of one unit.
   */
  unitCost: number;

  /**
   * Quantity multiplied by Unit Cost, rounded to two decimal places.
   */
  totalCost: number;

  /**
   * The unique identifier of the cost category.
   */
  categoryId: string;

  /**
   * The unique identifier of the task this cost belongs to, or null for a cost on the project
   * itself.
   */
  taskId: string | null;

  /**
   * The unique identifier of the person this cost is for, if any.
   */
  resourceId: string | null;

  /**
   * The date of this cost.
   */
  costDate: string;

  /**
   * True if this cost can be billed to the customer.
   */
  isBillable: boolean;

  /**
   * True if this cost should be reimbursed to whoever paid it.
   */
  isReimbursable: boolean;

  /**
   * The unique identifier of the user who created this cost.
   */
  createBy: string;

  /**
   * When this cost was created.
   */
  createDate: string;

  /**
   * The unique identifier of the user who last changed this cost.
   */
  modifyBy: string;

  /**
   * When this cost was last changed.
   */
  modifyDate: string;

  /**
   * The number of comments on this cost. Always included, whether or not the comments are.
   */
  commentCount: number;

  /**
   * The number of files attached to this cost. Always included, whether or not the files are.
   */
  fileCount: number;

  /**
   * The cost unit. Only included with the `unit` expansion.
   */
  unit: ProjectCostUnitDto | null;

  /**
   * The cost category. Only included with the `category` expansion.
   */
  category: ProjectCostCategoryDto | null;

  /**
   * The workspace tags on this cost, with their names and colors. Only included with the
   * `tags` expansion.
   */
  tags: ProjectCostTagDto[] | null;

  /**
   * The files attached to this cost. Only included with the `files` expansion.
   */
  files: ProjectCostFileDto[] | null;

  /**
   * The comments on this cost, oldest first. Only included with the `comments` expansion.
   */
  comments: ProjectCostCommentDto[] | null;

  /**
   * The task this cost belongs to, if any. Only included with the `task` expansion.
   */
  task: ProjectCostTaskDto | null;

  /**
   * The person this cost is for, if any. Only included with the `resource` expansion.
   */
  resource: ProjectCostResourceDto | null;
};
