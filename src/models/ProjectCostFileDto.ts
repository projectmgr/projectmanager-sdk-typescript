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
 * A file attached to a project cost.
 */
export type ProjectCostFileDto = {

  /**
   * The unique identifier of the file.
   */
  id: string;

  /**
   * The name of the file.
   */
  name: string;

  /**
   * The address to download the file from.
   */
  url: string;

  /**
   * When the file was attached.
   */
  createDate: string;

  /**
   * The type of the file.
   */
  fileType: string | null;

  /**
   * A readable label for the type of the file.
   */
  fileTypeLabel: string | null;

  /**
   * The size of the file, in bytes.
   */
  size: number;
};
