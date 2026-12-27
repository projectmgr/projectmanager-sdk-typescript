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
import { ProjectCostFileDto } from "../index.js";

export class ProjectCostFileClient {
  private readonly client: ProjectManagerClient;

  /**
   * Internal constructor for this client library
   */
  public constructor(client: ProjectManagerClient) {
    this.client = client;
  }

  /**
   * Retrieve the files attached to a cost, oldest first. Files that have been deleted, or that
   * failed the virus scan, are left out. A closed Project's cost files can still be retrieved.
   *
   * @param projectCostId The unique identifier of the cost
   */
  retrieveProjectCostFiles(projectCostId: string): Promise<AstroResult<ProjectCostFileDto[]>> {
    const url = `/api/data/project-costs/${projectCostId}/files`;
    return this.client.request<AstroResult<ProjectCostFileDto[]>>("get", url, null, null);
  }

  /**
   * Uploads a file and attaches it to a cost. The file is stored in the Project's default folder.
   *
   * When you upload a File, please allow a few moments for the File to be processed and verified.
   * ProjectManager may reject File uploads that contain problems such as malware. Once a File has
   * completed the upload process, you may retrieve it using the DownloadFile API.
   *
   * @param projectCostId The unique identifier of the cost
   * @param fileName The full path of a file to upload to the API
   */
  uploadProjectCostFile(projectCostId: string, fileName: string): Promise<AstroResult<ProjectCostFileDto>> {
    const url = `/api/data/project-costs/${projectCostId}/files`;
    return this.client.fileUpload("post", url, null, fileName);
  }
}
