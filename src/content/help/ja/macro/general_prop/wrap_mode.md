# WrapMode プロパティ (GeneralProp オブジェクト)

長い行を折り返すかどうかと、折り返す位置を指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の
\[折り返し方法\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
nMode = object.WrapMode;
object.WrapMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.WrapMode
object.WrapMode = nMode
```

## パラメーター

`nMode`

次の値から選択します。

|     |     |
| --- | --- |
| `eeWrapNone` | 行をまったく折り返さずに表示します。この場合は、論理行と表示行が常に一致します。 |
| `eeWrapByChar` | 指定する文字数で折り返します。指定する文字数は、 [\[普通行の文字数\] テキスト ボックス](../../dlg/properties/general/index) および <br> [\[引用行の文字数\] テキスト ボックス](../../dlg/properties/general/index) で指定します。 |
| `eeWrapByWindow` | 行をウィンドウの右端に合わせて折り返します。ウィンドウのサイズを変更すると、折り返し位置もウィンドウに合わせて変更します。 |
| `eeWrapByPage` | 行をページの右端に合わせて折り返します。この場合、印刷時の折り返し位置と表示中の折り返し位置が一致します。 |

## 解説

`nMode` が上記の値のいずれでもない場合、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.WrapMode = eeWrapByWindow;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
