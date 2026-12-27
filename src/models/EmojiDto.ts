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
 * An emoji the user adds to or removes from a discussion comment as their reaction.
 */
export type EmojiDto = {

  /**
   * The emoji's shortcode, including its colons, for example ":thumbsup:".
   */
  name: string;
};
