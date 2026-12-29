# ColorList プロパティ (DisplayProp オブジェクト)

色のリストの [DisplayList コレクション](../display_list/index) を取得します。

### \[JavaScript\]

```javascript
list = object.ColorList;
```

### \[VBScript\]

```vbscript
Set list = object.ColorList
```

## 例

### \[JavaScript\]

次の例では、コメントの文字色を緑に変更します。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).TextColor = 128 << 8;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
