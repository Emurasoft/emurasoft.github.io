# KeyboardProp オブジェクト

このオブジェクトには、構成のプロパティの [\[キーボード\] ページ](../../dlg/properties/keyboard/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Keyboard`](../config/keyboard) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`List`](list) | [KeyboardList コレクション](../keyboard_list/index) を取得します。 |

## 例

### \[JavaScript\]

次の例では、\[名前を付けて保存\] コマンドに Ctrl+Shift+F11 を割り当てます。

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
list
```
