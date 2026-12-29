# KeyboardProp 物件

此物件包含 **組態屬性** 中 [**鍵盤**頁面](../../dlg/properties/keyboard/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Keyboard`](../config/keyboard) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`List`](list) | 檢索 [`KeyboardList` 集合](../keyboard_list/index)。 |

## 範例

### \[JavaScript\]

以下範例會將 Ctrl+Shift+F11 指派給「另存新檔」命令。

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
list
```
