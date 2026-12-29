# LineColumnMode プロパティ (GeneralProp オブジェクト)

行番号と桁番号を表示する時の、行と桁の数え方を指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の
\[行、桁の表示方法\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
nMode = object.LineColumnMode;
object.LineColumnMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.LineColumnMode
object.LineColumnMode = nMode
```

## パラメーター

`nMode`

次の値から選択します。

|     |     |
| --- | --- |
| eeLineColumnView | 表示されている行番号、桁位置で数えます。行の途中で折り返しがあると、その折り返しも数えます。桁位置は、折り返し位置で 1 に戻ります。全角文字は 2 桁と数えます。ワープロ的な表示とも言えます。 |
| eeLineColumnLogicalA | 実際の改行コードで行番号と桁位置を数えます。表示がどのように折り返されていても、行番号と桁位置は影響されません。全角文字は 2 桁と数えます。タブ文字は 1 文字と数えます。 |
| eeLineColumnLogicalW | 実際の改行コードで行番号と桁位置を数えます。表示がどのように折り返されていても、行番号と桁位置は影響されません。全角文字は 1 桁と数えます。タブ文字は 1 文字と数えます。 |
| eeLineColumnTabA | 実際の改行コードで行番号と桁位置を数えます。表示がどのように折り返されていても、行番号と桁位置は影響されません。全角文字は 2 桁と数えます。タブ文字は空白に置き換えたものとして数えます。 |

## 解説

`nMode` が上記の値のいずれでもない場合、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.LineColumnMode = eeLineColumnLogicalW;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
