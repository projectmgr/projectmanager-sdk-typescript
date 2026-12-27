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
import { ProjectCostCommentDto } from "../index.js";
import { ProjectCostCommentCreateDto } from "../index.js";
import { ProjectCostCommentUpdateDto } from "../index.js";
import { EmojiDto } from "../index.js";

export class ProjectCostCommentClient {
  private readonly client: ProjectManagerClient;

  /**
   * Internal constructor for this client library
   */
  public constructor(client: ProjectManagerClient) {
    this.client = client;
  }

  /**
   * Retrieve every comment written about a cost, oldest first. A closed Project's cost comments
   * can still be retrieved.
   *
   * @param projectCostId The unique identifier of the cost
   */
  retrieveProjectCostComments(projectCostId: string): Promise<AstroResult<ProjectCostCommentDto[]>> {
    const url = `/api/data/project-costs/${projectCostId}/comments`;
    return this.client.request<AstroResult<ProjectCostCommentDto[]>>("get", url, null, null);
  }

  /**
   * Adds a Markdown-formatted comment to a cost.
   *
   * Comments are formatted using [Markdown](https://www.markdownguide.org/) and users should be
   * aware that HTML embedding is not permitted due to the risk of cross-site attacks and other
   * embedding challenges.
   *
   * @param projectCostId The unique identifier of the cost being commented upon
   * @param body The Markdown-formatted text of the comment
   */
  createProjectCostComment(projectCostId: string, body: ProjectCostCommentCreateDto): Promise<AstroResult<ProjectCostCommentDto>> {
    const url = `/api/data/project-costs/${projectCostId}/comments`;
    return this.client.request<AstroResult<ProjectCostCommentDto>>("post", url, null, body);
  }

  /**
   * Replaces the text of a comment on a cost. Only the comment's author can change it.
   *
   * Comments are formatted using [Markdown](https://www.markdownguide.org/) and users should be
   * aware that HTML embedding is not permitted due to the risk of cross-site attacks and other
   * embedding challenges.
   *
   * @param commentId The unique identifier of the comment
   * @param body The new Markdown-formatted text of the comment
   */
  updateProjectCostComment(commentId: string, body: ProjectCostCommentUpdateDto): Promise<AstroResult<object>> {
    const url = `/api/data/project-costs/comments/${commentId}`;
    return this.client.request<AstroResult<object>>("put", url, null, body);
  }

  /**
   * Removes a comment from a cost. Only the comment's author can remove it.
   *
   * @param commentId The unique identifier of the comment
   */
  removeProjectCostComment(commentId: string): Promise<AstroResult<object>> {
    const url = `/api/data/project-costs/comments/${commentId}`;
    return this.client.request<AstroResult<object>>("delete", url, null, null);
  }

  /**
   * Adds the user's emoji reaction to a comment on a cost, such as ":thumbsup:" to like it. Adding
   * an emoji the user has already reacted with changes nothing.
   *
   * @param commentId The unique identifier of the comment
   * @param body The shortcode of the emoji, including its colons
   */
  addProjectCostCommentEmoji(commentId: string, body: EmojiDto): Promise<AstroResult<object>> {
    const url = `/api/data/project-costs/comments/${commentId}/emoji`;
    return this.client.request<AstroResult<object>>("post", url, null, body);
  }

  /**
   * Removes the user's emoji reaction from a comment on a cost. Removing an emoji the user hasn't
   * reacted with changes nothing.
   *
   * @param commentId The unique identifier of the comment
   * @param body The shortcode of the emoji, including its colons
   */
  removeProjectCostCommentEmoji(commentId: string, body: EmojiDto): Promise<AstroResult<object>> {
    const url = `/api/data/project-costs/comments/${commentId}/emoji`;
    return this.client.request<AstroResult<object>>("delete", url, null, body);
  }
}
