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
import { ProjectCostTagDto } from "../index.js";
import { NameDto } from "../index.js";

export class ProjectCostTagClient {
  private readonly client: ProjectManagerClient;

  /**
   * Internal constructor for this client library
   */
  public constructor(client: ProjectManagerClient) {
    this.client = client;
  }

  /**
   * Retrieve the Tags on a cost, by name. A closed Project's cost tags can still be retrieved.
   *
   * @param projectCostId The unique identifier of the cost
   */
  retrieveProjectCostTags(projectCostId: string): Promise<AstroResult<ProjectCostTagDto[]>> {
    const url = `/api/data/project-costs/${projectCostId}/tags`;
    return this.client.request<AstroResult<ProjectCostTagDto[]>>("get", url, null, null);
  }

  /**
   * Replaces the Tags on a cost with the Tags named. Names are matched with the workspace's Tags
   * ignoring case, and a name the workspace doesn't have yet becomes a new Tag. An empty list
   * removes every Tag from the cost.
   *
   * @param projectCostId The unique identifier of the cost
   * @param body The names of the Tags the cost should have
   */
  replaceProjectCostTags(projectCostId: string, body: NameDto[]): Promise<AstroResult<ProjectCostTagDto[]>> {
    const url = `/api/data/project-costs/${projectCostId}/tags`;
    return this.client.request<AstroResult<ProjectCostTagDto[]>>("post", url, null, body);
  }

  /**
   * Adds the Tags named to a cost, keeping the Tags it already has. Names are matched with the
   * workspace's Tags ignoring case, and a name the workspace doesn't have yet becomes a new Tag.
   *
   * @param projectCostId The unique identifier of the cost
   * @param body The names of the Tags to add
   */
  addProjectCostTags(projectCostId: string, body: NameDto[]): Promise<AstroResult<ProjectCostTagDto[]>> {
    const url = `/api/data/project-costs/${projectCostId}/tags`;
    return this.client.request<AstroResult<ProjectCostTagDto[]>>("put", url, null, body);
  }

  /**
   * Removes the Tags named from a cost. Names are matched ignoring case, and a name the cost
   * doesn't have is ignored. The Tags themselves stay in the workspace.
   *
   * @param projectCostId The unique identifier of the cost
   * @param body The names of the Tags to remove
   */
  removeProjectCostTags(projectCostId: string, body: NameDto[]): Promise<AstroResult<ProjectCostTagDto[]>> {
    const url = `/api/data/project-costs/${projectCostId}/tags`;
    return this.client.request<AstroResult<ProjectCostTagDto[]>>("delete", url, null, body);
  }
}
