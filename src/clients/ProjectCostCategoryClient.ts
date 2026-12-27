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
import { ProjectCostCategoryDetailDto } from "../index.js";
import { ProjectCostCategoryCreateDto } from "../index.js";
import { ProjectCostCategoryUpdateDto } from "../index.js";

export class ProjectCostCategoryClient {
  private readonly client: ProjectManagerClient;

  /**
   * Internal constructor for this client library
   */
  public constructor(client: ProjectManagerClient) {
    this.client = client;
  }

  /**
   * Retrieves every cost category in the workspace, ordered by name, with whether each is the
   * default, the resource default or No Category. A workspace is given its initial categories
   * the first time they are retrieved.
   *
   */
  retrieveProjectCostCategories(): Promise<AstroResult<ProjectCostCategoryDetailDto[]>> {
    const url = `/api/data/project-costs/categories`;
    return this.client.request<AstroResult<ProjectCostCategoryDetailDto[]>>("get", url, null, null);
  }

  /**
   * Creates a cost category in the workspace. Only Name is required, and it must not match
   * another category's name, ignoring case. A new category is grey and holds neither default
   * unless asked to; making it a default takes the role from the category that held it.
   *
   * @param body The data used to create the category
   */
  createProjectCostCategory(body: ProjectCostCategoryCreateDto): Promise<AstroResult<ProjectCostCategoryDetailDto>> {
    const url = `/api/data/project-costs/categories`;
    return this.client.request<AstroResult<ProjectCostCategoryDetailDto>>("post", url, null, body);
  }

  /**
   * Renames or recolours a cost category, or makes it the default or the resource default. Only
   * the values sent are changed. Making a category a default takes the role from the category
   * that held it; costs keep their categories. No Category can't be renamed, but can be
   * recoloured and made either default.
   *
   * @param categoryId The unique identifier of the category
   * @param body The values to change
   */
  updateProjectCostCategory(categoryId: string, body: ProjectCostCategoryUpdateDto): Promise<AstroResult<ProjectCostCategoryDetailDto>> {
    const url = `/api/data/project-costs/categories/${categoryId}`;
    return this.client.request<AstroResult<ProjectCostCategoryDetailDto>>("put", url, null, body);
  }

  /**
   * Deletes a cost category. Every cost in it, on any Project, moves to No Category, and so does
   * the default or resource default if the category held one. No Category can't be deleted.
   *
   * @param categoryId The unique identifier of the category
   */
  deleteProjectCostCategory(categoryId: string): Promise<AstroResult<object>> {
    const url = `/api/data/project-costs/categories/${categoryId}`;
    return this.client.request<AstroResult<object>>("delete", url, null, null);
  }
}
