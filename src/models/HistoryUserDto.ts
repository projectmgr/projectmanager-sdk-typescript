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
 * The user who made a change in a history.
 */
export type HistoryUserDto = {

  /**
   * The user's resource id, or an empty id when the user can't be found.
   */
  id: string;

  /**
   * Not set for a history; kept so the response keeps its existing fields.
   */
  name: string | null;

  /**
   * The user's first name.
   */
  firstName: string | null;

  /**
   * The user's last name.
   */
  lastName: string | null;

  /**
   * The user's short display name.
   */
  shortName: string | null;

  /**
   * The user's initials, shown when they have no avatar.
   */
  initials: string | null;

  /**
   * The colour shown behind the user's initials, as a hex code.
   */
  color: string | null;

  /**
   * The URL of the user's avatar image, if they have one.
   */
  avatarUrl: string | null;

  /**
   * Whether the user is active in the workspace.
   */
  isActive: boolean;

  /**
   * Not set for a history; kept so the response keeps its existing fields.
   */
  resourceId: string;

  /**
   * The id of the user who made the change, as recorded with it.
   */
  userId: string | null;

  /**
   * Not set for a history; kept so the response keeps its existing fields.
   */
  percentWork: number;
};
