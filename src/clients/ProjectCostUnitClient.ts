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
import { ProjectCostUnitDetailDto } from "../index.js";
import { ProjectCostUnitCreateDto } from "../index.js";
import { ProjectCostUnitUpdateDto } from "../index.js";

export class ProjectCostUnitClient {
  private readonly client: ProjectManagerClient;

  /**
   * Internal constructor for this client library
   */
  public constructor(client: ProjectManagerClient) {
    this.client = client;
  }

  /**
   * Retrieves every cost unit in the workspace, ordered by name, with whether each is the
   * default, the resource default (Hour) or a system unit (Each and Hour). A workspace is given
   * its initial units the first time they are retrieved.
   *
   */
  retrieveProjectCostUnits(): Promise<AstroResult<ProjectCostUnitDetailDto[]>> {
    const url = `/api/data/project-costs/units`;
    return this.client.request<AstroResult<ProjectCostUnitDetailDto[]>>("get", url, null, null);
  }

  /**
   * Creates a cost unit in the workspace. Only Name is required, and it must not match another
   * unit's name, ignoring case. A new unit isn't the default unless asked to be; making it the
   * default takes the role from the unit that held it.
   *
   * @param body The data used to create the unit
   */
  createProjectCostUnit(body: ProjectCostUnitCreateDto): Promise<AstroResult<ProjectCostUnitDetailDto>> {
    const url = `/api/data/project-costs/units`;
    return this.client.request<AstroResult<ProjectCostUnitDetailDto>>("post", url, null, body);
  }

  /**
   * Renames a cost unit, or makes it the default. Only the values sent are changed. Making a
   * unit the default takes the role from the unit that held it; costs keep their units. Each and
   * Hour can't be renamed, but either can be made the default.
   *
   * @param unitId The unique identifier of the unit
   * @param body The values to change
   */
  updateProjectCostUnit(unitId: string, body: ProjectCostUnitUpdateDto): Promise<AstroResult<ProjectCostUnitDetailDto>> {
    const url = `/api/data/project-costs/units/${unitId}`;
    return this.client.request<AstroResult<ProjectCostUnitDetailDto>>("put", url, null, body);
  }

  /**
   * Deletes a cost unit. Every cost in it, on any Project, moves to the default unit. If the
   * unit was the default, the role returns to Each and the costs move there. Each and Hour can't
   * be deleted.
   *
   * @param unitId The unique identifier of the unit
   */
  deleteProjectCostUnit(unitId: string): Promise<AstroResult<object>> {
    const url = `/api/data/project-costs/units/${unitId}`;
    return this.client.request<AstroResult<object>>("delete", url, null, null);
  }
}
