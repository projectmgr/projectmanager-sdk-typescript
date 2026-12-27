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

import { ProjectManagerClient } from "../index.js";
import { AstroResult } from "../index.js";
import { ProjectCostDto } from "../index.js";
import { ProjectCostCreateDto } from "../index.js";
import { ProjectCostUpdateDto } from "../index.js";

export class ProjectCostClient {
  private readonly client: ProjectManagerClient;

  /**
   * Internal constructor for this client library
   */
  public constructor(client: ProjectManagerClient) {
    this.client = client;
  }

  /**
   * Retrieve the costs of the specified Project: the costs entered on the Project and its Tasks,
   * and the resource costs that come from people's allocations and timesheets. A closed Project's
   * costs can still be retrieved. To retrieve the costs of one Task, filter by its `taskId`.
   *
   * Each cost carries the ids of its unit, category, Task and person, and its numbers of comments
   * and files. The related objects themselves can be included with the `include` parameter.
   *
   * The `QueryProjectCosts` API uses Gridify-style querying. For a full description of query rules, see
   * [Querying Tutorial](https://developer.projectmanager.com/getting-started/querying-tutorial).  When querying
   * for costs, you can use filters, sorting, pagination, and you can also request additional
   * data to be included in the API result.  The QueryProjectCosts API returns a maximum of 1000 results per
   * request as a single page.  To retrieve all costs for a Project, you must fetch pages starting with the
   * number 1 until a page has fewer costs than the page size.
   *
   * @param projectId The unique identifier of the Project
   * @param filter A Gridify formatted filter used to search by `name`, `costType`, `costSource`, `resourceId`, `costDate`, `categoryId`, `taskId`, `isBillable`, `isReimbursable` and/or `tagId`. `name` is matched case-insensitively. `costType` is `Planned` or `Actual`, and `costSource` is `ItemisedCost` or `ResourceCost`. `costDate` is a date in the form `yyyy-MM-dd`. `taskId` matches the costs on that Task; `taskId=null` matches the costs on the Project itself, and `taskId!=null` the costs on any Task. `tagId` matches costs that have that tag.
   * @param sort A Gridify formatted ordering used to sort by `name`, `costType`, `costSource`, `costDate`, `quantity`, `unitCost`, `totalCost`, `unit.name`, `category.name`, `isBillable`, `isReimbursable`, `createDate`, `modifyDate` and/or `id`. Defaults to `costDate asc`. Costs that sort the same are always in order of `id`, so pages are stable.
   * @param include A comma separated list of additional data to include in each result: `unit`, `category`, `tags`, `files`, `comments`, `task` and/or `resource`. Nothing is included by default. The numbers of comments and files are always included.
   * @param page The page number to retrieve, starting at 1. Defaults to 1.
   * @param pageSize The number of costs, no less than 1 or more than 1000, per page. Defaults to 1000.
   */
  queryProjectCosts(projectId: string, filter?: string, sort?: string, include?: string, page?: number, pageSize?: number): Promise<AstroResult<ProjectCostDto[]>> {
    const url = `/api/data/project-costs/projects/${projectId}`;
    const options = {
      params: {
        'filter': filter,
        'sort': sort,
        'include': include,
        'page': page,
        'pageSize': pageSize,
      },
    };
    return this.client.request<AstroResult<ProjectCostDto[]>>("get", url, options, null);
  }

  /**
   * Creates an itemised cost on the specified Project.
   *
   * Only Name is required. Type defaults to Planned, Quantity to 1, Unit Cost to 0, Date to today,
   * and Unit and Category to the workspace's defaults. A cost can be on one of the Project's
   * Tasks, a summary Task included, and can name a person in the workspace. Tags, comments and
   * files are added once the cost exists. Requires edit access to the Project.
   *
   * The created cost is returned with every expansion: its unit, category, tags, files,
   * comments, task and person.
   *
   * @param projectId The unique identifier of the Project
   * @param body The data used to create the cost
   */
  createProjectCost(projectId: string, body: ProjectCostCreateDto): Promise<AstroResult<ProjectCostDto>> {
    const url = `/api/data/project-costs/projects/${projectId}`;
    return this.client.request<AstroResult<ProjectCostDto>>("post", url, null, body);
  }

  /**
   * Retrieves a single cost by its unique identifier: a cost entered on a Project or one of its
   * Tasks, or a resource cost that comes from a person's allocations or timesheets. A cost on a
   * closed Project can still be retrieved.
   *
   * The cost is returned with every expansion: its unit, category, tags, files, comments, task
   * and person, and its numbers of comments and files.
   *
   * @param projectCostId The unique identifier of the cost
   */
  retrieveProjectCost(projectCostId: string): Promise<AstroResult<ProjectCostDto>> {
    const url = `/api/data/project-costs/${projectCostId}`;
    return this.client.request<AstroResult<ProjectCostDto>>("get", url, null, null);
  }

  /**
   * Updates a cost. On a resource cost, whose values come from its person's allocations or
   * time, only the category, billable and reimbursable can be changed; any other value sent must
   * be the one it already has.
   *
   * Only the values sent are changed; anything left out keeps its current value. Changing the
   * Task moves the cost to another of its Project's Tasks, which can be a summary Task. Send
   * the Task as null to move the cost to the Project itself, the person as null to remove them,
   * and an empty description to remove it. A cost's type can't be changed, and its tags,
   * comments and files are managed separately. Requires edit access to the cost's Project,
   * which can't be closed.
   *
   * The updated cost is returned with every expansion: its unit, category, tags, files,
   * comments, task and person.
   *
   * @param projectCostId The unique identifier of the cost
   * @param body The values to change
   */
  updateProjectCost(projectCostId: string, body: ProjectCostUpdateDto): Promise<AstroResult<ProjectCostDto>> {
    const url = `/api/data/project-costs/${projectCostId}`;
    return this.client.request<AstroResult<ProjectCostDto>>("put", url, null, body);
  }

  /**
   * Deletes an itemised cost. Resource costs can't be deleted here: they come and go with
   * people's allocations and timesheets.
   *
   * Restoring an earlier version of the Project brings a deleted cost back. Requires edit
   * access to the cost's Project, which can't be closed.
   *
   * @param projectCostId The unique identifier of the cost
   */
  deleteProjectCost(projectCostId: string): Promise<AstroResult<object>> {
    const url = `/api/data/project-costs/${projectCostId}`;
    return this.client.request<AstroResult<object>>("delete", url, null, null);
  }
}
