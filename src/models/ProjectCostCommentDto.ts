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

import { DiscussionEmoji } from "../index.js";

/**
 * A comment on a cost. Comments are formatted using [Markdown](https://www.markdownguide.org/)
 * and users should be aware that HTML embedding is not permitted due to the risk of cross-site
 * attacks and other embedding challenges.
 */
export type ProjectCostCommentDto = {

  /**
   * The unique identifier of the comment.
   */
  id: string;

  /**
   * The text of the comment, in Markdown format.
   */
  text: string;

  /**
   * The unique identifier of the user who wrote the comment.
   */
  authorId: string;

  /**
   * The name of the user who wrote the comment, or null if they are no longer in the workspace.
   */
  authorName: string | null;

  /**
   * When the comment was written.
   */
  createDate: string;

  /**
   * When the comment's text was last changed; the same as the create date if it never has been.
   * Emoji reactions don't change it.
   */
  modifyDate: string;

  /**
   * The emoji reactions to the comment, each with the users who reacted with it. Empty if there
   * are none.
   */
  emoji: DiscussionEmoji[];
};
