# KeyboardItem 物件

此物件是組態的一個快速鍵。若要取得此物件，請使用 [`KeyboardList` 集合](../keyboard_list/index)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Command`](command) | 指定命令 ID。 |
| [`Flags`](flags) | 指定要同時按住的按鍵（例如 Ctrl 和 Shift），以及 `Key` 是否為虛擬按鍵碼。 |
| [`Key`](key) | 以虛擬按鍵碼或字元碼指定按鍵。 |

## 範例

### \[JavaScript\]

以下範例會顯示第一個快速鍵的按鍵和命令編號。

```javascript
item = document.Config.Keyboard.List.Item( 1 );
alert( item.Key + ", " + item.Command );
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
command
flags
key
```
