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
 * The person a project cost is for.
 */
export type ProjectCostResourceDto = {

  /**
   * The unique identifier of the Resource.
   */
  id: string;

  /**
   * The Resource's display name.
   */
  name: string | null;

  /**
   * The Resource's first name.
   */
  firstName: string | null;

  /**
   * The Resource's last name.
   */
  lastName: string | null;

  /**
   * The Resource's short name.
   */
  shortName: string | null;

  /**
   * The Resource's initials, shown when there is no avatar.
   */
  initials: string;

  /**
   * The colour shown behind the Resource's initials.
   */
  color: string | null;

  /**
   * The address of the Resource's avatar image.
   */
  avatarUrl: string | null;

  /**
   * The Resource's email address.
   */
  email: string | null;

  /**
   * False if the Resource has been deactivated.
   */
  isActive: boolean;
};
