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

import { HistoryDataDto } from "../index.js";
import { HistoryUserDto } from "../index.js";
import { int64 } from "../index.js";

/**
 * One line of an item's change history: what changed, how, who changed it and when.
 */
export type EntityHistoryDto = {

  /**
   * The line's id, unique within one history. Lines worked out from events rather than stored,
   * such as a project cost's, have negative ids.
   */
  id: number;

  /**
   * What changed: the field or part of the item, such as name, quantity or tag.
   */
  type: string;

  /**
   * How it changed, such as created, changed, added, removed, deleted or restored.
   */
  action: string;

  /**
   * The values before and after the change.
   */
  data: HistoryDataDto;

  /**
   * The user who made the change.
   */
  modifier: HistoryUserDto;

  /**
   * When the change was made, in UTC.
   */
  date: string;

  /**
   * The application that made the change, when it was made through the API.
   */
  applicationName: string | null;

  /**
   * The id of the API key that made the change, when it was made through the API.
   */
  tokenId: string | null;

  /**
   * The name of the API key that made the change, when it was made through the API.
   */
  tokenName: string | null;
};
