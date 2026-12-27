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
 * The values a history line records.
 */
export type HistoryDataDto = {

  /**
   * The value before the change, or null when there was none.
   */
  from: object | null;

  /**
   * The value after the change, or null when there is none.
   */
  to: object | null;

  /**
   * Extra detail some lines carry, such as the date of the project version a restore went back
   * to.
   */
  type: object | null;
};
