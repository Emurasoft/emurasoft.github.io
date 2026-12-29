# Type プロパティ (LanguageServerProp オブジェクト)

使用する言語サーバーを指定します。構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の \[文書タイプ\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
type = object.Type;
object.Type = type;
```

### \[VBScript\]

```vbscript
type = object.Type
object.Type = type
```

## 注意

Type プロパティは次の値のいずれかである必要があります。

|     |     |
| --- | --- |
| eeTypeCSS | CSS |
| eeTypeCpp | C++ |
| eeTypeHTML | HTML |
| eeTypeJS | JavaScript |
| eeTypeJSON | JSON |
| eeTypePerl | Perl |
| eeTypePython | Python |

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.LanguageServer.Type = eeTypeJS;
cfg.Save();
```

## バージョン

EmEditor Professional Version 23.0 以上で利用できます。
