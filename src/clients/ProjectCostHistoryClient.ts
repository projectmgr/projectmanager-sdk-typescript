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
import { EntityHistoryDto } from "../index.js";

export class ProjectCostHistoryClient {
  private readonly client: ProjectManagerClient;

  /**
   * Internal constructor for this client library
   */
  public constructor(client: ProjectManagerClient) {
    this.client = client;
  }

  /**
   * Retrieve the history of a cost, newest change first. Names are shown as they were when each
   * change was made, so a unit, category, task or person renamed or deleted since still reads as it
   * did. A closed Project's cost history can still be retrieved.
   *
   * @param projectCostId The unique identifier of the cost
   */
  retrieveProjectCostHistory(projectCostId: string): Promise<AstroResult<EntityHistoryDto[]>> {
    const url = `/api/data/project-costs/${projectCostId}/history`;
    return this.client.request<AstroResult<EntityHistoryDto[]>>("get", url, null, null);
  }
}
