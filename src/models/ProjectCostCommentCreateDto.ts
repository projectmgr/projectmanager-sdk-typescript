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
 * A new comment on a cost.
 */
export type ProjectCostCommentCreateDto = {

  /**
   * The text of the comment, in Markdown format.
   *
   * Comments are formatted using [Markdown](https://www.markdownguide.org/) and users should be
   * aware that HTML embedding is not permitted due to the risk of cross-site attacks and other
   * embedding challenges.
   */
  text: string;
};
